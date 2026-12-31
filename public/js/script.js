// Example starter JavaScript for disabling form submissions if there are invalid fields
(() => {
  'use strict'

  document.querySelectorAll('.price-input').forEach(input => {
    input.addEventListener('input', () => {
      const value = input.value.replace(/[^\d.]/g, '')
      const decimalIndex = value.indexOf('.')

      input.value = decimalIndex === -1
        ? value
        : `${value.slice(0, decimalIndex)}.${value.slice(decimalIndex + 1).replace(/\./g, '').slice(0, 2)}`
    })
  })

  // Fetch all the forms we want to apply custom Bootstrap validation styles to
  const forms = document.querySelectorAll('.needs-validation')

  // Loop over them and prevent submission
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }

      form.classList.add('was-validated')
    }, false)
  })
})()