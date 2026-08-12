document.addEventListener(
    "DOMContentLoaded",
    initializeDownloads
);


async function initializeDownloads() {
    const loadingElements =
        document.querySelectorAll(
            "[data-release-loading]"
        );

    setReleaseLoading(
        loadingElements,
        true
    );

    try {
        const release =
            await fetchLatestRelease();

        updateDownloadLinks(release);
        updateVersion(release);

    } catch (error) {

        console.error(
            "Erreur récupération release GitHub:",
            error
        );

        showDownloadError();

    } finally {

        setReleaseLoading(
            loadingElements,
            false
        );
    }
}


async function fetchLatestRelease() {

    const {
        GITHUB_OWNER,
        GITHUB_REPO,
        GITHUB_API_URL
    } = MEDIGEST_CONFIG;

    if (
        !GITHUB_OWNER ||
        !GITHUB_REPO ||
        GITHUB_OWNER === "TON_COMPTE_GITHUB" ||
        GITHUB_REPO === "TON_DEPOT_MEDIGESTPRO"
    ) {
        throw new Error(
            "Dépôt GitHub non configuré."
        );
    }

    const url =
        `${GITHUB_API_URL}/repos/` +
        `${GITHUB_OWNER}/` +
        `${GITHUB_REPO}/releases/latest`;

    const response =
        await fetch(url, {
            headers: {
                "Accept":
                    "application/vnd.github+json"
            }
        });

    if (!response.ok) {
        throw new Error(
            `GitHub API HTTP ${response.status}`
        );
    }

    return await response.json();
}


function updateDownloadLinks(release) {

    const assets =
        release.assets || [];

    const androidAsset =
        findAndroidAsset(assets);

    const windowsAsset =
        findWindowsAsset(assets);

    setDownload(
        "android",
        androidAsset
    );

    setDownload(
        "windows",
        windowsAsset
    );
}


function findAndroidAsset(assets) {

    return assets.find((asset) => {

        const name =
            asset.name.toLowerCase();

        return (
            name.endsWith(".apk") &&
            (
                name.includes("android") ||
                name.includes("mobile")
            )
        );
    });
}


function findWindowsAsset(assets) {

    return assets.find((asset) => {

        const name =
            asset.name.toLowerCase();

        return (
            (
                name.endsWith(".exe") ||
                name.endsWith(".msi") ||
                name.endsWith(".zip")
            ) &&
            (
                name.includes("windows") ||
                name.includes("win")
            )
        );
    });
}


function setDownload(
    platform,
    asset
) {

    const links =
        document.querySelectorAll(
            `[data-download="${platform}"]`
        );

    links.forEach((link) => {

        if (!asset) {

            link.classList.add("disabled");
            link.removeAttribute("href");

            link.textContent =
                "Téléchargement indisponible";

            return;
        }

        link.href =
            asset.browser_download_url;

        link.target = "_blank";
        link.rel =
            "noopener noreferrer";

        link.classList.remove("disabled");
    });
}


function updateVersion(release) {

    const elements =
        document.querySelectorAll(
            "[data-release-version]"
        );

    const version =
        release.tag_name ||
        release.name ||
        "Dernière version";

    elements.forEach((element) => {
        element.textContent = version;
    });
}


function setReleaseLoading(
    elements,
    loading
) {
    elements.forEach((element) => {
        element.hidden = !loading;
    });
}


function showDownloadError() {

    document
        .querySelectorAll(
            "[data-download-error]"
        )
        .forEach((element) => {
            element.hidden = false;
        });
}
