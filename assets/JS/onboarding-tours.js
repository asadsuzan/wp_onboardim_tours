(function ($) {
    $(document).ready(function () {
        console.log("Onboarding Tours plugin loaded ✅");

        // Example placeholder tour step
        const steps = [
            {
                selector: "#wpadminbar",
                content: "This is your admin bar. You can access shortcuts here."
            },
            {
                selector: "#menu-dashboard",
                content: "This is your dashboard menu."
            }
        ];

        let currentStep = 0;

        function showStep(index) {
            const step = steps[index];
            if (!step) return;

            const $target = $(step.selector);
            if ($target.length) {
                alert(step.content); // TEMP: Replace with real tooltip/overlay later
            }
        }

        // Start tour on load (for testing)
        showStep(currentStep);
    });
})(jQuery);
