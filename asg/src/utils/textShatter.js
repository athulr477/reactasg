import { animate } from 'framer-motion';

const SELECTOR_TARGETS = 'h1, h2, h3, h4, h5, h6, p, a, button, li, blockquote, figcaption, label';
const PROTECTED_ATTRIBUTE = 'data-shatter-protect';
const elementDataMap = new Map();
let shatterState = false;
let animationLock = false;
let floatingAnimationId = null;
let cursorPosition = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
let cursorListenerAttached = false;
let resizeListenerAttached = false;
let observer;

const isProtected = (element) => !!element?.closest?.(`[${PROTECTED_ATTRIBUTE}]`);

const randomInRange = (min, max) => Math.random() * (max - min) + min;

const getEffectiveColor = (computedStyle) => {
  const textFill = computedStyle?.getPropertyValue?.('-webkit-text-fill-color')?.trim?.();
  if (textFill && textFill !== 'none') {
    return textFill;
  }
  return computedStyle?.color ?? '';
};

const hasVisibleColor = (colorValue) => {
  if (!colorValue) {
    return false;
  }

  const normalized = colorValue.trim().toLowerCase();
  if (!normalized || normalized === 'transparent') {
    return false;
  }

  const rgbaMatch = normalized.match(/rgba?\(([^)]+)\)/);
  if (rgbaMatch) {
    const parts = rgbaMatch[1]
      .split(',')
      .map((part) => part.trim())
      .filter(Boolean);

    if (parts.length === 4) {
      const alpha = parseFloat(parts[3]);
      return Number.isFinite(alpha) ? alpha > 0.02 : true;
    }

    return true;
  }

  if (normalized.startsWith('#')) {
    // #00000000 style hex indicates transparency when length is 9 and alpha is 00
    if (normalized.length === 9 && normalized.endsWith('00')) {
      return false;
    }
    return normalized.length > 1;
  }

  return true;
};

const handleMouseMove = (event) => {
  cursorPosition = { x: event.clientX, y: event.clientY };
};

const updateBaseCenters = () => {
  elementDataMap.forEach((data) => {
    data.letterStates.forEach((state) => {
      const rect = state.element.getBoundingClientRect();
      state.baseCenter = {
        x: rect.left + rect.width / 2 - state.x,
        y: rect.top + rect.height / 2 - state.y,
      };
    });
  });
};

const ensureListeners = () => {
  if (typeof window === 'undefined') {
    return;
  }

  if (!cursorListenerAttached) {
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    cursorListenerAttached = true;
  }

  if (!resizeListenerAttached) {
    window.addEventListener('resize', updateBaseCenters);
    resizeListenerAttached = true;
  }
};

const stopFloatingAnimations = () => {
  if (floatingAnimationId) {
    window.cancelAnimationFrame(floatingAnimationId);
    floatingAnimationId = null;
  }
};

const startFloatingAnimations = () => {
  stopFloatingAnimations();

  const letterStates = Array.from(elementDataMap.values()).flatMap((data) => data.letterStates);
  if (!letterStates.length) {
    return;
  }

  const update = () => {
    letterStates.forEach((state) => {
      const { element, baseDisplacement } = state;
      if (!element || !baseDisplacement) {
        return;
      }

      state.floatPhaseX += state.floatSpeedX;
      state.floatPhaseY += state.floatSpeedY;

      const driftX = Math.cos(state.floatPhaseX) * state.floatRadiusX;
      const driftY = Math.sin(state.floatPhaseY) * state.floatRadiusY;

      let nextX = baseDisplacement.x + driftX;
      let nextY = baseDisplacement.y + driftY;

      const centerX = state.baseCenter.x + nextX;
      const centerY = state.baseCenter.y + nextY;
      const dx = centerX - cursorPosition.x;
      const dy = centerY - cursorPosition.y;
      const distance = Math.hypot(dx, dy) || 1;

      if (distance < 200) {
        const influence = (1 - distance / 200) ** 2;
        const repel = influence * 16;
        nextX += (dx / distance) * repel;
        nextY += (dy / distance) * repel;
      }

      state.rotation += state.rotationDrift;
      state.x = nextX;
      state.y = nextY;
      state.renderX = nextX;
      state.renderY = nextY;
      element.style.transform = `translate3d(${nextX}px, ${nextY}px, 0) rotate(${state.rotation}deg)`;
    });

    floatingAnimationId = window.requestAnimationFrame(update);
  };

  floatingAnimationId = window.requestAnimationFrame(update);
};

const prepareElement = (element) => {
  if (!element || elementDataMap.has(element)) {
    return elementDataMap.get(element) ?? null;
  }

  if (isProtected(element)) {
    return null;
  }

  const originalHtml = element.innerHTML;
  const originalText = element.textContent;

  const textNodes = [];
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  let currentNode;
  while ((currentNode = walker.nextNode())) {
    if (currentNode.textContent.trim().length) {
      textNodes.push(currentNode);
    }
  }

  if (!textNodes.length) {
    return null;
  }

  element.setAttribute('data-shatter-original', originalHtml);
  element.setAttribute('data-shatter-label', originalText);
  element.setAttribute('aria-label', originalText);

  textNodes.forEach((node) => {
    const fragment = document.createDocumentFragment();
    const textContent = node.textContent;

    for (let i = 0; i < textContent.length; i += 1) {
      const char = textContent[i];
      const span = document.createElement('span');
      span.className = 'shatter-letter';
      span.textContent = char === ' ' ? '\u00A0' : char;
    span.style.display = 'inline-block';
    span.style.transformOrigin = '50% 50%';
    span.style.willChange = 'transform, color';
      span.dataset.index = String(i);
      fragment.appendChild(span);
    }

    node.parentNode.replaceChild(fragment, node);
  });

  const letters = Array.from(element.querySelectorAll('.shatter-letter'));
  if (!letters.length) {
    element.innerHTML = originalHtml;
    element.removeAttribute('data-shatter-original');
    element.removeAttribute('data-shatter-label');
    element.removeAttribute('aria-label');
    return null;
  }

  const baseColors = [];
  const colorVisibility = [];

  letters.forEach((letter) => {
    const computedStyle = window.getComputedStyle(letter);
    const effectiveColor = getEffectiveColor(computedStyle);
    baseColors.push(effectiveColor);
    colorVisibility.push(hasVisibleColor(effectiveColor));
  });

  const letterStates = letters.map((letter, idx) => {
    const rect = letter.getBoundingClientRect();
    return {
      element: letter,
      index: idx,
      x: 0,
      y: 0,
      rotation: 0,
      renderX: 0,
      renderY: 0,
      baseDisplacement: { x: 0, y: 0 },
      floatPhaseX: Math.random() * Math.PI * 2,
      floatPhaseY: Math.random() * Math.PI * 2,
      floatSpeedX: randomInRange(0.003, 0.005),
      floatSpeedY: randomInRange(0.0035, 0.006),
      floatRadiusX: randomInRange(4, 10),
      floatRadiusY: randomInRange(4, 10),
      rotationDrift: 0,
      baseCenter: {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      },
      animationControl: null,
    };
  });

  const elementData = {
    element,
    originalHtml,
    originalText,
    letters,
  baseColors,
  colorVisibility,
    letterStates,
  };

  elementDataMap.set(element, elementData);
  return elementData;
};

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const shatterText = async (options = {}) => {
  if (animationLock || shatterState) {
    return;
  }

  animationLock = true;
  ensureListeners();

  // Prepare any remaining elements that weren't caught by the observer
  const allElements = document.querySelectorAll(SELECTOR_TARGETS);
  allElements.forEach(el => {
    if (!elementDataMap.has(el)) {
      prepareElement(el);
    }
  });

  // The elements are now prepared by the IntersectionObserver,
  // so we just need to use the data from the map.
  const processed = Array.from(elementDataMap.values()).filter(data => data && data.letters.length);

  if (!processed.length) {
    animationLock = false;
    return;
  }

  stopFloatingAnimations();

  const explosionPromises = [];

  processed.forEach((data) => {
    data.letterStates.forEach((state, index) => {
      const letter = state.element;
      const hasSolidColor = data.colorVisibility?.[index] ?? true;
      const fallbackColor = getComputedStyle(letter).color;
      const baseColor = data.baseColors[index] || fallbackColor;

      const targetX = randomInRange(-220, 220);
      const targetY = randomInRange(-200, 200);
      const targetRotation = randomInRange(-140, 140);

      const animationProps = {
        transform: [
          'translate3d(0px, 0px, 0) rotate(0deg)',
          `translate3d(${targetX}px, ${targetY}px, 0) rotate(${targetRotation}deg)`,
        ],
      };

      if (hasSolidColor) {
        animationProps.color = [baseColor, baseColor];
      }

      const controls = animate(
        letter,
        animationProps,
        {
          duration: randomInRange(0.62, 0.82),
          easing: 'easeOut',
          delay: index * 0.0035,
        }
      );

      state.animationControl?.stop?.();
      state.animationControl = controls;

      explosionPromises.push(
        controls.finished.then(() => {
          state.baseDisplacement = { x: targetX, y: targetY };
          state.floatPhaseX = Math.random() * Math.PI * 2;
          state.floatPhaseY = Math.random() * Math.PI * 2;
          state.floatSpeedX = randomInRange(0.0028, 0.0045);
          state.floatSpeedY = randomInRange(0.0032, 0.0052);
          state.floatRadiusX = randomInRange(8, 18);
          state.floatRadiusY = randomInRange(8, 18);
          state.rotationDrift = randomInRange(-0.01, 0.01);
          state.x = targetX;
          state.y = targetY;
          state.renderX = targetX;
          state.renderY = targetY;
          state.rotation = targetRotation;
          state.animationControl = null;
          if (hasSolidColor) {
            letter.style.color = baseColor;
          } else {
            letter.style.color = '';
          }
        })
      );
    });
  });

  await Promise.all(explosionPromises);

  options?.onExplodeComplete?.();

  updateBaseCenters();
  startFloatingAnimations();

  options?.onFloatingStart?.();

  shatterState = true;
  animationLock = false;
};

export const restoreText = async (options = {}) => {
  if (animationLock || !shatterState) {
    return;
  }

  animationLock = true;

  const entries = Array.from(elementDataMap.values());
  if (!entries.length) {
    shatterState = false;
    animationLock = false;
    options?.onComplete?.();
    return;
  }

  options?.onMagnetizeStart?.();

  const magnetDelay = options?.magnetDelay ?? 0.7;
  const stagger = options?.stagger ?? 0.012;

  await wait(magnetDelay * 1000);

  stopFloatingAnimations();
  updateBaseCenters();
  options?.onReassembleStart?.();

  const reassemblyPromises = [];

  entries.forEach((data) => {
    const { letterStates, baseColors, element, originalHtml } = data;

    const letterPromises = letterStates.map((state, index) => {
      const letter = state.element;
      const baseColor = baseColors[index] || '';

      const currentTransform = `translate3d(${state.x}px, ${state.y}px, 0) rotate(${state.rotation}deg)`;
      letter.style.transform = currentTransform;

      const snapControls = animate(
        letter,
        {
          transform: [
            currentTransform,
            `translate3d(${state.x * 0.15}px, ${state.y * 0.15}px, 0) rotate(${state.rotation * 0.15}deg)`,
            'translate3d(0px, 0px, 0) rotate(0deg)'
          ],
        },
        {
          delay: index * stagger,
          duration: 1.6,
          easing: 'easeInOut',
        }
      );

      state.animationControl?.stop?.();
      state.animationControl = snapControls;

      const colorControls = animate(
        letter,
        {
          color: baseColor,
        },
        {
          delay: index * stagger + 0.2,
          duration: 1.2,
          easing: 'easeOut',
        }
      );

      return Promise.all([
        snapControls.finished.then(() => {
          letter.style.transform = '';
          state.x = 0;
          state.y = 0;
          state.rotation = 0;
          state.renderX = 0;
          state.renderY = 0;
          state.baseDisplacement = { x: 0, y: 0 };
          state.rotationDrift = 0;
          state.floatPhaseX = Math.random() * Math.PI * 2;
          state.floatPhaseY = Math.random() * Math.PI * 2;
          state.floatRadiusX = randomInRange(4, 10);
          state.floatRadiusY = randomInRange(4, 10);
          state.floatSpeedX = randomInRange(0.003, 0.005);
          state.floatSpeedY = randomInRange(0.0035, 0.006);
          state.animationControl = null;
        }),
        colorControls.finished,
      ]);
    });

    reassemblyPromises.push(
      Promise.all(letterPromises).then(() => {
        element.innerHTML = originalHtml;
        element.removeAttribute('data-shatter-original');
        element.removeAttribute('data-shatter-label');
        element.removeAttribute('aria-label');
        elementDataMap.delete(element);
        if (observer && !isProtected(element)) {
          observer.observe(element);
        }
      })
    );
  });

  await Promise.all(reassemblyPromises);

  shatterState = false;
  animationLock = false;
  options?.onComplete?.();
};

export const isShattered = () => shatterState;
export const isBusy = () => animationLock;

// New initialization function
export const initShatterSystem = () => {
  if (observer) {
    observer.disconnect();
  }

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (isProtected(entry.target)) {
            observer.unobserve(entry.target);
            return;
          }
          // Use requestIdleCallback for better performance
          if (typeof window !== 'undefined' && window.requestIdleCallback) {
            window.requestIdleCallback(() => {
              prepareElement(entry.target);
            });
          } else {
            // Fallback for browsers without requestIdleCallback
            setTimeout(() => {
              prepareElement(entry.target);
            }, 0);
          }
          // Once prepared, we don't need to watch it anymore until it's restored
          observer.unobserve(entry.target);
        }
      });
    },
    {
      rootMargin: '100px 0px', // Reduced margin for better performance
      threshold: 0.01
    }
  );

  const elements = document.querySelectorAll(SELECTOR_TARGETS);
  elements.forEach((el) => {
    if (!isProtected(el)) {
      observer.observe(el);
    }
  });

  return () => {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
  };
};
