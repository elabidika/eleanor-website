const sendEmail = () => {
    let name = document.getElementById("submit_name")
    let email = document.getElementById("submit_email")
    let comment = document.getElementById("submit_comment")

    let mailto = `mailto:contact@eleanortravel.com?subject=${name.value} - ${email.value}&boby=${comment.value}`
    console.log(mailto)
    window.open(mailto)
}