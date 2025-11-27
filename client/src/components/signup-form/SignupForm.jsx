import { useState } from "react";
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import Row from 'react-bootstrap/Row';
import { Formik } from 'formik';
import * as yup from 'yup';
import CaptchaFile from "../captcha/CaptchaFile.jsx";
import axios from "axios";

function SignupForm() {
    const [captchaToken, setCaptchaToken] = useState("");

    const handleToken = (token) => {
        setCaptchaToken(token);
    };

    // Formik will pass `values` automatically
    const submitForm = async (values) => {
        if (!captchaToken) {
            alert("Please verify captcha!");
            return;
        }

        console.log("Captcha token:", captchaToken);
        console.log("Form values:", values);

        try {
            const response = await axios.post("http://localhost:5000/api/signup", {
                ...values,
                token: captchaToken,
            });
            console.log("Server response:", response.data);
            alert("Signup successful!");
        } catch (e) {
            console.error("Error submitting form:", e.response ? e.response.data : e.message);
            alert("There was an error submitting the form.");
        }
    };

    const schema = yup.object().shape({
        firstName: yup.string().required("First name is required"),
        lastName: yup.string().required("Last name is required"),
        username: yup.string().required("Username is required"),
        city: yup.string().required("City is required"),
        state: yup.string().required("State is required"),
        zip: yup.string().required("Zip is required"),
        terms: yup.bool().oneOf([true], 'Terms must be accepted').required(),
    });

    return (
        <Formik
            initialValues={{
                firstName: '',
                lastName: '',
                username: '',
                city: '',
                state: '',
                zip: '',
                terms: false,
            }}
            validationSchema={schema}
            onSubmit={submitForm} // ✅ Formik passes values automatically
        >
            {({ handleSubmit, handleChange, values, touched, errors }) => (
                <Form
                    noValidate
                    onSubmit={handleSubmit} // ✅ use Formik's handleSubmit directly
                    style={{
                        maxWidth: "420px",
                        margin: "50px auto",
                        padding: "40px",
                        backgroundColor: "#e8f1ff",
                        borderRadius: "12px",
                        boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
                        display: "flex",
                        flexDirection: "column",
                        gap: "18px",
                    }}
                >
                    <h3 className="text-monospace text-center">Signup here</h3>

                    <Row className="mb-3">
                        <Form.Group as={Col} md="6" controlId="validationFormik01">
                            <Form.Label>First name</Form.Label>
                            <Form.Control
                                type="text"
                                name="firstName"
                                value={values.firstName}
                                onChange={handleChange}
                                isInvalid={touched.firstName && !!errors.firstName}
                            />
                            <Form.Control.Feedback type="invalid">
                                {errors.firstName}
                            </Form.Control.Feedback>
                        </Form.Group>

                        <Form.Group as={Col} md="6" controlId="validationFormik02">
                            <Form.Label>Last name</Form.Label>
                            <Form.Control
                                type="text"
                                name="lastName"
                                value={values.lastName}
                                onChange={handleChange}
                                isInvalid={touched.lastName && !!errors.lastName}
                            />
                            <Form.Control.Feedback type="invalid">
                                {errors.lastName}
                            </Form.Control.Feedback>
                        </Form.Group>
                    </Row>

                    <Form.Group className="mb-3" controlId="validationFormikUsername">
                        <Form.Label>Username</Form.Label>
                        <InputGroup hasValidation>
                            <InputGroup.Text id="inputGroupPrepend">@</InputGroup.Text>
                            <Form.Control
                                type="text"
                                placeholder="Username"
                                aria-describedby="inputGroupPrepend"
                                name="username"
                                value={values.username}
                                onChange={handleChange}
                                isInvalid={!!errors.username}
                            />
                            <Form.Control.Feedback type="invalid">
                                {errors.username}
                            </Form.Control.Feedback>
                        </InputGroup>
                    </Form.Group>

                    <Row className="mb-3">
                        <Form.Group as={Col} md="6" controlId="validationFormik03">
                            <Form.Label>City</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="City"
                                name="city"
                                value={values.city}
                                onChange={handleChange}
                                isInvalid={!!errors.city}
                            />
                            <Form.Control.Feedback type="invalid">
                                {errors.city}
                            </Form.Control.Feedback>
                        </Form.Group>

                        <Form.Group as={Col} md="3" controlId="validationFormik04">
                            <Form.Label>State</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="State"
                                name="state"
                                value={values.state}
                                onChange={handleChange}
                                isInvalid={!!errors.state}
                            />
                            <Form.Control.Feedback type="invalid">
                                {errors.state}
                            </Form.Control.Feedback>
                        </Form.Group>

                        <Form.Group as={Col} md="3" controlId="validationFormik05">
                            <Form.Label>Zip</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Zip"
                                name="zip"
                                value={values.zip}
                                onChange={handleChange}
                                isInvalid={!!errors.zip}
                            />
                            <Form.Control.Feedback type="invalid">
                                {errors.zip}
                            </Form.Control.Feedback>
                        </Form.Group>
                    </Row>

                    <Form.Group className="mb-3">
                        <CaptchaFile onToken={handleToken} />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Check
                            type="checkbox"
                            label="Accept terms and conditions"
                            name="terms"
                            checked={values.terms}
                            onChange={handleChange}
                            isInvalid={!!errors.terms}
                        />
                        <Form.Control.Feedback type="invalid">
                            {errors.terms}
                        </Form.Control.Feedback>
                    </Form.Group>

                    <Button type="submit">Signup</Button>
                </Form>
            )}
        </Formik>
    );
}

export default SignupForm;
