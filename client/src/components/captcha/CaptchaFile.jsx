import ReCAPTCHA from "react-google-recaptcha";

const SITE_KEY = import.meta.env.VITE_SITE_KEY;

function CaptchaFile({ onToken }) {
    const handleCaptcha = (value) => {
        onToken(value);
    };

    return (
        <div>
            <ReCAPTCHA
                sitekey={SITE_KEY}
                onChange={handleCaptcha}
            />
        </div>
    );
}

export default CaptchaFile;
