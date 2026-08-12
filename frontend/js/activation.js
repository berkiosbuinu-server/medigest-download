document.addEventListener(
    "DOMContentLoaded",
    initializeActivation
);


function initializeActivation() {

    const form =
        document.getElementById(
            "activation-form"
        );

    if (!form) {
        return;
    }

    form.addEventListener(
        "submit",
        handleActivation
    );
}


async function handleActivation(event) {

    event.preventDefault();

    const form =
        event.currentTarget;

    const submitButton =
        form.querySelector(
            'button[type="submit"]'
        );

    const email =
        document
            .getElementById("email")
            .value
            .trim();

    const activationCode =
        document
            .getElementById("activation-code")
            .value
            .trim();

    clearActivationMessages();

    if (!email) {
        showActivationError(
            "Veuillez saisir votre adresse email."
        );
        return;
    }

    if (!activationCode) {
        showActivationError(
            "Veuillez saisir votre code d'activation."
        );
        return;
    }

    setActivationLoading(
        submitButton,
        true
    );

    try {

        const result =
            await activateSubscription({
                email,
                activation_code:
                    activationCode
            });

        showActivationSuccess(result);

    } catch (error) {

        showActivationError(
            error.message
        );

    } finally {

        setActivationLoading(
            submitButton,
            false
        );
    }
}


function setActivationLoading(
    button,
    loading
) {

    if (!button) {
        return;
    }

    button.disabled = loading;

    button.dataset.originalText ??=
        button.textContent;

    button.textContent =
        loading
            ? "Activation en cours..."
            : button.dataset.originalText;
}


function clearActivationMessages() {

    const success =
        document.getElementById(
            "activation-success"
        );

    const error =
        document.getElementById(
            "activation-error"
        );

    if (success) {
        success.hidden = true;
    }

    if (error) {
        error.hidden = true;
    }
}


function showActivationError(
    message
) {

    const element =
        document.getElementById(
            "activation-error"
        );

    if (!element) {
        return;
    }

    element.textContent = message;
    element.hidden = false;
}


function showActivationSuccess(
    data
) {

    const element =
        document.getElementById(
            "activation-success"
        );

    if (!element) {
        return;
    }

    const message =
        data?.message ||
        "Votre abonnement a été activé avec succès.";

    element.textContent = message;
    element.hidden = false;
}
