/* Scroll reveals for arsene.nl. The page is prerendered without a client
   runtime, so this small standalone script owns the scroll entrances.
   CSS keeps every element visible by default; only groups that are still
   below the viewport at load are prepared, and each plays exactly once. */
(function () {
	function installReferenceReveals(root) {
		var reduced = matchMedia('(prefers-reduced-motion: reduce)');
		var animations = new Map();
		var elements = Array.prototype.slice.call(root.querySelectorAll('[data-reveal]'));

		function finish(element) {
			element.dataset.revealPlayed = 'true';
			delete element.dataset.revealPending;
			var animation = animations.get(element);
			if (animation) animation.cancel();
			animations.delete(element);
		}

		var observer =
			typeof IntersectionObserver === 'function'
				? new IntersectionObserver(
						function (entries) {
							entries.forEach(function (entry) {
								if (!entry.isIntersecting) return;
								var element = entry.target;
								observer.unobserve(element);
								element.dataset.revealPlayed = 'true';
								delete element.dataset.revealPending;
								if (
									reduced.matches ||
									document.visibilityState === 'hidden' ||
									entry.boundingClientRect.bottom <= 0
								)
									finish(element);
								else if (animations.get(element)) animations.get(element).play();
							});
						},
						{ threshold: 0, rootMargin: '0px 0px 96px 0px' }
					)
				: undefined;

		function stop() {
			if (observer) observer.disconnect();
			elements.forEach(finish);
		}
		function onPreference() {
			if (reduced.matches) stop();
		}
		reduced.addEventListener('change', onPreference);

		// A viewport that grows (window resize, full-page capture) shows pending
		// groups at once instead of leaving them hidden behind a scroll trigger.
		function onResize() {
			animations.forEach(function (_animation, element) {
				if (element.dataset.revealPlayed === 'true') return;
				if (element.getBoundingClientRect().top < innerHeight) {
					if (observer) observer.unobserve(element);
					finish(element);
				}
			});
		}
		addEventListener('resize', onResize);

		elements.forEach(function (element) {
			if (element.dataset.revealPlayed === 'true') return;
			var rect = element.getBoundingClientRect();
			// Never hide content that is already visible (first paint or restored scroll).
			if (
				reduced.matches ||
				!observer ||
				!element.animate ||
				rect.top < innerHeight ||
				document.visibilityState === 'hidden'
			) {
				finish(element);
				return;
			}
			var type = element.dataset.reveal;
			// Transform-only: a static capture of a pending group still shows its
			// content (offset by a few pixels), never an empty section.
			var transform =
				type === 'media'
					? 'translateY(36px)'
					: type === 'slide'
						? 'translateX(-16px)'
						: 'translateY(28px)';
			var delay = Math.min(Number(element.dataset.revealDelay) || 0, 240);
			var animation = element.animate([{ transform: transform }, { transform: 'none' }], {
				duration: 600,
				delay: delay,
				easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
				fill: 'backwards'
			});
			animation.pause();
			animation.onfinish = function () {
				finish(element);
			};
			animations.set(element, animation);
			element.dataset.revealPending = 'true';
			observer.observe(element);
		});
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', function () {
			installReferenceReveals(document);
		});
	} else {
		installReferenceReveals(document);
	}
})();
