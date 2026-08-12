async function apiRequest(
    endpoint,
    options = {}
) {
    const url =
        `${MEDIGEST_CONFIG.API_BASE_URL}${endpoint}`;

    const defaultHeaders = {
        "Content-Type": "application/json",
        "Accept": "application/json"
    };

    const response = await fetch(url, {
        ...options,

        headers: {
            ...defaultHeaders,
            ...(options.headers || {})
        }
    });

    let data = null;

    const contentType =
        response.headers.get("content-type") || "";

    if (contentType.includes("application/json")) {
        data = await response.json();
    } else {
        data = await response.text();
    }

    if (!response.ok) {
        const message =
            data?.detail ||
            data?.message ||
            "Une erreur est survenue.";

        throw new Error(message);
    }

    return data;
}


/*
 * Vérification de disponibilité de l'API.
 */
async function checkApiHealth() {
    try {
        const response = await fetch(
            `${MEDIGEST_CONFIG.API_BASE_URL}/openapi.json`,
            {
                method: "GET",
                headers: {
                    "Accept": "application/json"
                }
            }
        );

        return response.ok;
    } catch (error) {
        console.error(
            "API indisponible :",
            error
        );

        return false;
    }
}


/*
 * IMPORTANT :
 *
 * Cette fonction sera reliée au véritable endpoint
 * d'activation du backend.
 *
 * Nous ne devons pas inventer ici le endpoint tant
 * que nous n'avons pas regardé subscriptions.py.
 */
async function activateSubscription(payload) {

    /*
     * TODO:
     *
     * Exemple uniquement :
     *
     * return await apiRequest(
     *     "/subscriptions/activate",
     *     {
     *         method: "POST",
     *         body: JSON.stringify(payload)
     *     }
     * );
     */

    throw new Error(
        "Endpoint d'activation à connecter au backend."
    );
}
