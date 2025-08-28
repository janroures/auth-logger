// Parse the hash parameters from URL
function parseHashParams() {
    const hash = window.location.hash.substring(1); // remove #
    const params = new URLSearchParams(hash);
    return {
        access_token: params.get('access_token'),
        refresh_token: params.get('refresh_token'),
        expires_in: params.get('expires_in'),
        token_type: params.get('token_type')
    };
}

// Send tokens back to your extension
function redirectToExtension() {
    const tokens = parseHashParams();

    if (!tokens.access_token) {
        console.error("No access token found in redirect URL");
        return;
    }

    // Replace with your extension ID
    const extensionUrl = `chrome-extension://fiemdhenhgkdemjbkinemclodfbcfoie/pages/auth-callback.html`;

    // Append the tokens to the extension URL
    const redirectUrl = `${extensionUrl}#access_token=${tokens.access_token}&refresh_token=${tokens.refresh_token}&expires_in=${tokens.expires_in}&token_type=${tokens.token_type}`;

    // Redirect to extension page
    window.location.href = redirectUrl;
}

// Run the redirect automatically
redirectToExtension();
