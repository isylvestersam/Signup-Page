// Queries
const texttInputs = document.querySelectorAll('.textInput')
const error = document.querySelectorAll('.error')
const steps =document.querySelectorAll('.step')
const next =document.querySelector('#next')
const goBackBtn =document.querySelector('#goBack')
const indicator = document.querySelectorAll('.indicator')
const freeText = document.querySelectorAll('.freeText')
const icon = document.querySelectorAll(".icon")
const price = document.querySelectorAll(".price")
const selectedPlan = document.querySelectorAll(".selectedPlan")
const label = document.querySelectorAll(".label")
const addOns = document.querySelectorAll(".addOn")
const addonPrice = document.querySelectorAll(".addonPrice")
const planToggle = document.querySelector('#planToggle')
const mobileFooter = document.querySelector('.mobileFooter')
const divider = document.querySelector('.divider')
const planText = document.querySelector('.planText')
const totalText = document.querySelector('.totalText')
const billingText = document.querySelector('.billingText')
const confirmbtn = document.querySelector('.confirmbtn')
const change = document.querySelector('.change')
const items = document.querySelectorAll('.items')
const itemPrice = document.querySelectorAll('.itemPrice')

const data = {};
data['billing'] = 9

let currStep = 0;
let billingIdx = 0;
const yearlyBilling = [90, 120, 150];
const monthlyBilling = [9, 12, 15];
const addOnMonthly = [1, 2, 2];
const addOnYearly = [10, 20, 20];
const planNames = ['Arcade', 'Advanced', 'Pro']
let planStore = 'Arcade'
let billing = monthlyBilling[0];
let totalAddOn = 0;
let totalBilling = billing + totalAddOn;


const slide = (page) => {
    // steps[page].classList.remove('');
    steps[page].classList.add('hidden', 'absolute')
    steps[1].classList.remove('absolute', 'right-[-100rem]', 'w-full')
    steps[1].classList.add('w-full', 'lg:left-auto', 'lg:translate-x-0', 'lg:static')
    goBackBtn.classList.remove('text-transparent')
}

texttInputs.forEach((input, i) => {
    input.addEventListener('input', () => {
        let value = input.value.trim();

        if (value === '') {
            error[i].classList.remove('hidden')
            error[i].textContent =  `This field is required`
            
        }

        else if (texttInputs[i].id === 'email' && (!value.includes('@') || !value.includes('.com'))) {
            error[i].classList.remove('hidden');
            error[i].textContent = 'Please enter a valid email';
        }

        else {
            error[i].classList.add(`hidden`)
        }

        let allValid = true;
        texttInputs.forEach((inp, j) => {
            let val = inp.value.trim();
            if (val === '') allValid = false
            else if (inp.id === 'email' && (!val.includes('@') || !val.includes('.com'))) allValid = false
        })
        if (allValid) {
            mobileFooter.classList.remove('hidden')
            mobileFooter.classList.add('flex')
            texttInputs.forEach((inp, k) => {
                data[inp.id] = inp.value.trim()
            })
        }
        else {
            mobileFooter.classList.add('hidden')
        }
    })
})

next.addEventListener('click', e => {
    if (currStep === 0 ) {
        slide(0);
        indicatorFunction.add(0)
        currStep++;
    }
// }
    else if ( currStep === 1) {
        steps[1].classList.add('hidden', 'absolute')
        steps[2].classList.remove('absolute', 'right-[-100rem]', 'w-full','hidden')
        steps[2].classList.add('w-full', 'lg:left-auto', 'lg:translate-x-0', 'lg:static')
        currStep++
        slide(0);
        indicatorFunction.add(1)
    }

    else if ( currStep === 2) {
        steps[2].classList.add('hidden', 'absolute')
        steps[3].classList.remove('absolute', 'right-[-100rem]', 'w-full', 'hidden')
        steps[3].classList.add('w-full', 'lg:left-auto', 'lg:translate-x-0', 'lg:static', 'mx-auto')
        currStep++
        indicatorFunction.add(2)
        next.classList.add('hidden')
        confirmbtn.classList.remove('hidden')
    }
})


// Indicator Function
const indicatorFunction = {
        add (no) {
            indicator[no + 1].classList.add('active')
            indicator[no + 1].classList.remove('inactive')
            indicator[no].classList.add('inactive')
            indicator[no].classList.remove('active')
        },

        remove (no) {
            indicator[no + 1].classList.add('inactive')
            indicator[no + 1].classList.remove('active')
            indicator[no].classList.add('active')
            indicator[no].classList.remove('inactive')
        },

        removeLast (no) {
            // indicator[no - 1].classList.remove('active')
            // indicator[no - 1].classList.add('inactive')
            indicator[no].classList.add('inactive')
            indicator[no].classList.remove('active')
        }
}

goBackBtn.addEventListener('click', e => {
    if (currStep === 1) {
        currStep--
        // steps[0].classList.remove('hidden', '-translate-x-1/2')
        // steps[1].classList.add('absolute', 'right-[-100rem]', 'w-full')
        // // steps[1].classList.remove('w-full', 'lg:left-auto', 'lg:translate-x-0', 'lg:static')
        steps[0].classList.remove('hidden')
        steps[1].classList.add('absolute', 'right-[-100rem]', 'w-full')
        steps[1].classList.remove('w-full', 'lg:left-auto', 'lg:translate-x-0', 'lg:static')
        // goBackBtn.classList.remove('text-transparent')
        goBackBtn.classList.add('text-transparent')

        indicatorFunction.remove(0)
    }

    else if (currStep === 2) {
        currStep--
        steps[1].classList.remove('hidden', )
        steps[2].classList.add('absolute', 'right-[-100rem]', 'w-full')
        steps[2].classList.remove('w-full', 'lg:left-auto', 'lg:translate-x-0', 'lg:static')

        indicatorFunction.remove(1)
    }

    else if ( currStep === 3) {
        currStep--
        steps[2].classList.remove('hidden', 'absolute')
        steps[3].classList.add('absolute', 'right-[-100rem]', 'w-full')
        steps[3].classList.remove('w-full', 'lg:left-auto', 'lg:translate-x-0', 'lg:static')

        indicatorFunction.remove(2)
        next.classList.remove('hidden')
        confirmbtn.classList.add('hidden')
    }

    else if ( currStep === 4) {
        currStep--
        steps[3].classList.remove('hidden', '-translate-x-1/2')
        steps[4].classList.add('absolute', 'right-[-100rem]', 'w-full')
        steps[1].classList.remove('w-full', 'lg:left-auto', 'lg:translate-x-0', 'lg:static')
        
    }
})

confirmbtn.addEventListener('click', e => {
    if (currStep === 3) {
        steps[3].classList.add('hidden', 'absolute')
        steps[4].classList.remove('absolute', 'right-[-100rem]', 'w-full')
        steps[4].classList.add('w-full', 'lg:left-auto', 'lg:translate-x-0', 'lg:static', 'mx-auto')
        currStep++
        indicatorFunction.add(2)
        mobileFooter.classList.add('hidden')
        indicatorFunction.removeLast(3)
    }
})

change.addEventListener('click', e => {
    currStep -= 2
        steps[1].classList.remove('absolute', 'right-[-100rem]', 'w-full', 'hidden')
        steps[1].classList.add('w-full', 'lg:left-auto', 'lg:translate-x-0', 'lg:static')
        steps[2].classList.add('hidden', 'absolute')
        steps[3].classList.add('hidden', 'absolute')
        next.classList.remove('hidden')
        confirmbtn.classList.add('hidden')
            indicator[1].classList.add('active')
            indicator[1].classList.remove('inactive')
            indicator[3].classList.add('inactive')
            indicator[3].classList.remove('active')
})



////// Select Your plan
planToggle.addEventListener('change', e => {
    const yearly = ['$90/yr', '$120/yr', '$150/yr']
    const monthly = ['$9/mo', '$12/mo', '$15/mo']
    const addOnMonthlyText = ['$1/mo', '$2/mo', '$2/mo'];
    const addOnYearlyText = ['$10/yr', '$20/yr', '$20/yr'];

    let isChecked = false

    for (let i = 0; i < freeText.length; i++) {
        if (!planToggle.checked) {
            freeText[i].classList.add('hidden')
            icon[i].classList.remove('mb-[1.25rem]')
            
            for (let i = 0; i < price.length; i++) {
                price[i].textContent = monthly[i]
                addonPrice[i].textContent = addOnMonthlyText[i]
            }
            
        }

        else {
            isChecked = true;
            freeText[i].classList.remove('hidden')
            
            icon[i].classList.add('mb-[1.25rem]')
                for (let i = 0; i < price.length; i++) {
                price[i].textContent = yearly[i]
                addonPrice[i].textContent = addOnYearlyText[i]
                }
        }
    }
    if (!isChecked){
        billing = monthlyBilling[billingIdx]
        totalBilling = billing + totalAddOn;
        data['billing'] = billing
        planText.textContent = `${planStore} (Monthly)`
        totalText.textContent = `+$${totalBilling}/mo`
        billingText.textContent = `+$${billing}/mo`
    }
    else {
        billing = yearlyBilling[billingIdx]
        totalBilling = billing + totalAddOn;
        data['billing'] = billing
        planText.textContent = `${planStore} (Yearly)`
        totalText.textContent = `+$${totalBilling}/yr`
        billingText.textContent = `+$${billing}/yr`
    }

    let addOnTotal = 0;
addOns.forEach((a, i) => {
    if (a.checked) {
        if (!planToggle.checked) {
        addOnTotal += addOnMonthly[i];
        itemPrice[i].textContent = `$${addOnMonthly[i]}/mo`;
        } 
    else {
        addOnTotal += addOnYearly[i];
        itemPrice[i].textContent = `+$${addOnYearly[i]}/yr`;
        }
    }
    });

    totalAddOn = addOnTotal;
    totalBilling = billing + totalAddOn;
    data['addOn'] = totalAddOn;
    data['totalBilling'] = totalBilling;

    if (!planToggle.checked) {
        totalText.textContent = `+$${totalBilling}/mo`;
        billingText.textContent = `+$${billing}/mo`;
        } 
    else {
        totalText.textContent = `+$${totalBilling}/yr`;
        billingText.textContent = `+$${billing}/yr`;
    }

    
})// // Plan Select
selectedPlan.forEach( (plan, idx) => {
    plan.addEventListener('change', e => {
        if (plan.checked) {
            planStore = planNames[idx];
            totalText.textContent = `+$${totalBilling}/mo`
            
            // Remove Selected from all plans
            label.forEach(l => {
                l.classList.remove('selected')
            })

            //add selected to the selcted plan
            plan.parentElement.classList.add('selected')


            // switch prices for monthly and yearly
            if (!planToggle.checked) {
                billingIdx = idx
                billing = monthlyBilling[idx]
                totalBilling = billing + totalAddOn;
                planText.textContent = `${planNames[idx]} (Monthly)`
                totalText.textContent = `+$${totalBilling}/mo`
                billingText.textContent = `+$${billing}/mo`
            }
            else {
                billingIdx = idx
                billing = yearlyBilling[idx]
                data['billing'] = billing
                totalBilling = billing + totalAddOn;
                planText.textContent = `${planNames[idx]} (Yearly)`
                totalText.textContent = `+$${totalBilling}/yr`
                billingText.textContent = `+$${billing}/yr`
            }
        }

    })
}
)

////////////////// AddOn Picker
addOns.forEach( (addOn, idx) => {
    addOn.addEventListener('change', e => {
        let addOnTotal = 0;
        anyChecked = false

        addOns.forEach((a, i) => {
            if (a.checked) {
                anyChecked = true
                items[i].classList.add('flex')
                items[i].classList.remove('hidden')

                if (!planToggle.checked) {
                    addOnTotal += addOnMonthly[i]
                    itemPrice[i].textContent = `$${addOnMonthly[i]}/mo`
                }
                else {
                    addOnTotal += addOnYearly[i]
                    itemPrice[i].textContent = `+$${addOnYearly[i]}/yr`
                }
            }
            else {
                items[i].classList.add('flex')
                items[i].classList.add('hidden')
            }
        })
            
        if (!anyChecked) {
            divider.classList.remove('flex')
            divider.classList.add('hidden')
        } else {
            divider.classList.add('flex')
            divider.classList.remove('hidden')
        }

        totalAddOn = addOnTotal;
        totalBilling = billing + totalAddOn;
        data['addOn'] = addOnTotal;
        data['totalBilling'] = totalBilling;
        if (!planToggle.checked) {
            totalText.textContent = `+$${totalBilling}/mo`
        }
        else {
            totalText.textContent = `+$${totalBilling}/yr`
        }
        
    })
})