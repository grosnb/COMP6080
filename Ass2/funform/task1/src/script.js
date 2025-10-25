
/**
 * Renders the text-area with the string provided by the output function and
 * checks what text should be displayed for the select-all-btn button.
 */
const render = () => {
  if (getAllChecked()) {
    document.getElementById('select-all-btn').value = "Deselect all";
  } else {
    document.getElementById('select-all-btn').value = "Select All";
  }
  document.getElementById('form-result').value = output();
}

/**
 * Adds all elements with the provided ids into a static node list.
 * The following ids belong to the text box inputs.
 */
const textInputs = document.querySelectorAll('#street-name, #suburb, #postcode, #dob');

/**
 * Adds event listeners to all the elements of the node list textInputs.
 * Listener calls render when the text inputs experience a blur event.
 */
for (const element of textInputs) {
  element.addEventListener('blur', () => {
    render();
  })
}

/**
 * Adds an event listener to the select building type input.
 * Listener calls render when the building type is changed.
 */
document.getElementById('building-type').addEventListener('change', () => {
  render();
})

/**
 * Adds all the elements with the name 'features' into a node list.
 */
const checkboxInputs = document.getElementsByName('features');

/**
 * Adds event listeners to all the elements of the node list checkboxInputs.
 * Listener calls render when the checkboxes are checked or unchecked.
 */
for (const element of checkboxInputs) {
  element.addEventListener('change', () => {
    render();
  })
}

/**
 * Adds a listener to the select-all-btn input.
 * Listener sets all elements of node list checkboxInputs to false if all the
 * checkboxes are already true, sets all elements to false otherwise, and calls
 * render when the button input is clicked.
 */
document.getElementById('select-all-btn').addEventListener('click', () => {
  if (getAllChecked() === true) {
    for (const element of checkboxInputs) {
      element.checked = false;
    }
  } else {
    for (const element of checkboxInputs) {
      element.checked = true;
    }
  }
  render();
})

/**
 * Checks if all the checkboxes with name 'feature' are checked or not.
 */
const getAllChecked = () => {
  let allChecked = true;
  for (const element of checkboxInputs) {
    if (element.checked === false) {
      allChecked = false;
      break;
    }
  }
  return allChecked;
}

/**
 * Adds a listener to the reset button input.
 * Listener resets the entire form to its default values when the button input
 * is clicked.
 */
document.getElementById('reset-form').addEventListener('click', () => {
  document.forms[0].reset();
})

/**
 * Contains a series of decorators that determine what message should
 * be displayed in the form-result text area.
 */
const output = () => {
  let str = '';

  // The first four decorators return the next decorator function when the
  // text input is valid and false otherwise.
  const streetDecorator = () => {
    const street = document.getElementById('street-name').value;
    if (street.length >= 3 && street.length <= 50) {
      str += 'and your address is ' + street + ' St, ';
      return suburbDecorator;
    } else {
      str = 'Please input a valid street name';
      return false;
    }
  }

  const suburbDecorator = () => {
    const suburb = document.getElementById('suburb').value;
    if (suburb.length >= 3 && suburb.length <= 50) {
      str += suburb + ', ';
      return postcodeDecorator;
    } else {
      str = 'Please input a valid suburb';
      return false;
    }
  }

  const postcodeDecorator = () => {
    const postcode = document.getElementById('postcode').value;
    if (postcode.match('^[0-9]{4}$')) {
      str += postcode + ', Australia. ';
      return ageDecorator;
    } else {
      str = 'Please input a valid postcode';
      return false;
    }
  }

  const ageDecorator = () => {
    const dob = dateTransform(document.getElementById('dob').value);
    // The current date and the date of birth are both parsed as the number
    // of milliseconds that have passed since 1970 UTC. The difference is found
    // and represented as a Date object in order to find the number of full
    // years that have passed between the two original dates. Then, 1970 is
    // subtracted from this difference in order to find the user's age. 
    const age = (new Date(Date.now() - Date.parse(dob)).getFullYear() - 1970);
    if ((dob.match('[0-9]{2}/[0-9]{2}/[0-9]{4}') && !isNaN(Date.parse(dob)))) {
      str = 'You are ' + age + ' years old, ' + str;
      return buildingDecorator;
    } else {
      str = 'Please enter a valid date of birth';
      return false;
    }
  }

  const buildingDecorator = () => {
    const type = document.getElementById('building-type').value;
    str += 'Your building is ';
    if (type === 'house') {
      str += 'a House';
    } else {
      str += 'an Apartment';
    }
    str += ', and it has ';
    return featuresDecorator;
  }

  const featuresDecorator = () => {
    let temp = 'no features';
    let count = 0;
    const features = Array.from(document.getElementsByName('features')).reverse();
    for (const feature of features) {
      if (!feature.checked) {
        continue;
      }
      if (count === 0) {
        temp = feature.value;
        ++count;
      } else if (count === 1) {
        temp = feature.value + ', and ' + temp;
        ++count;
      } else {
        temp = feature.value + ', ' + temp;
      }
    }
    str += temp;
    return 'end';
  }
  
  let fn = streetDecorator;
  // If fn is no longer an instanceof Function, then the text input is invalid
  // and the error string will be returned immediately.
  while (fn instanceof Function) {
    fn = fn();
  }
  return str;
}

/**
 * Rearranges strings of the format DD/MM/YYYY to MM/DD/YYYY in order to be
 * parsed by the JavaScript Date object.
 */
const dateTransform = (str) => {
  const arr = str.split('/');
  return arr[1] + '/' + arr[0] + '/' + arr[2];
}
