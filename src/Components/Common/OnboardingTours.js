import React, { useEffect, useRef, useState } from 'react'
// Example placeholder tour step
// const steps = [
//   {
//     selector: "wpobtp",
//     content: "This is your wpobtp. You can access shortcuts here."
//   },
//   {
//     selector: "wpobtpmain",
//     content: "This is your main ."
//   }
// ];



const OnboardingTours = ({ attributes }) => {
  const { steps } = attributes || []
  const [currentStep, setCurrentStep] = useState(0)
  // const itemToBeHighlightedRef = useRef(null)
  console.log(attributes);


  useEffect(() => {
    function showStep(index) {
      const step = steps[index] || {}
      if (!step) return;
      console.log("current step", step);

      const target = step?.selector
      if (!target) return;
      console.log("target for current step", target);
      // alert(step.content); // TEMP: Replace with real tooltip/overlay later
      const targetEle = document.getElementById(target)
      if (!targetEle) return;
      console.log("founded targeted element", targetEle);
      const onboardingHighlightItems = document.querySelectorAll('.obtp_onboarding_highlight_item')

      console.log('previously highlighted elemets', onboardingHighlightItems);

      if (onboardingHighlightItems.length) {
        onboardingHighlightItems.forEach((item) => {
          item.classList.remove('obtp_onboarding_highlight_item')
        });
      }



      targetEle.classList.add('obtp_onboarding_highlight_item')


    }

    showStep(currentStep)

  }, [])


  return (

    <div className="onboarding-tours-block-container">
      {/* The actual tour overlay/tooltip component would typically go here, 
          and its position calculated based on the external targetEle. */}
      <strong>Tour Block Active: Step {currentStep + 1}</strong>
    </div>
  )
}

export default OnboardingTours