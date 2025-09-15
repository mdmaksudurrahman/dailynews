import { useFormik } from "formik";
import * as Yup from 'yup';
import { Alert } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { sendMessage } from "../../store/utils/thunks";
import { toast } from "react-toastify";

const Contact = () => {
    const dispatch = useDispatch();
    const formik = useFormik({
        initialValues: {
            email: '',
            firstname: '',
            lastname: '',
            message: '',
        },
        validationSchema: Yup.object({
            email: Yup.string().email('Invalid email address').required('Email is required'),
            firstname: Yup.string().max(15, 'Must be 15 characters or less').required('First name is required'),
            lastname: Yup.string().max(20, 'Must be 20 characters or less').required('Last name is required'),
            message: Yup.string().max(500, 'Must be 500 characters or less').required('Message is required'),
        }),

        onSubmit: (values, { resetForm }) => {
            dispatch(sendMessage(values))
                .unwrap()
                .then(response => {
                    resetForm();
                    toast.success("Thank you, we will get back to you soon!", {
                        position: "top-right",
                    });
                })
                .catch(err => {
                    toast.error("Sorry, try again later!", {
                        position: "top-right",
                    });
                });

        }
    });

    return (
        <>
            <h1>Contact us</h1>
            <form className="mt-3" onSubmit={formik.handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email address</label>
                    <input
                        type="email"
                        className="form-control"
                        name="email"
                        placeholder="email@example.com"
                        {...formik.getFieldProps('email')}
                    />
                    {formik.errors.email && formik.touched.email ? (
                        <Alert className="mt-3" variant="danger">
                            {formik.errors.email}
                        </Alert>
                    ) : null}
                </div>
                <div className="mb-3">
                    <label htmlFor="firstname" className="form-label">First name</label>
                    <input
                        type="text"
                        className="form-control"
                        name="firstname"
                        placeholder="Enter your first name"
                        {...formik.getFieldProps('firstname')}
                    />
                    {formik.errors.firstname && formik.touched.firstname ? (
                        <Alert className="mt-3" variant="danger">
                            {formik.errors.firstname}
                        </Alert>
                    ) : null}
                </div>
                <div className="mb-3">
                    <label htmlFor="lastname" className="form-label">Last name</label>
                    <input
                        type="text"
                        className="form-control"
                        name="lastname"
                        placeholder="Enter your last name"
                        {...formik.getFieldProps('lastname')}
                    />
                    {formik.errors.lastname && formik.touched.lastname ? (
                        <Alert className="mt-3" variant="danger">
                            {formik.errors.lastname}
                        </Alert>
                    ) : null}
                </div>
                <div className="mb-3">
                    <label htmlFor="message" className="form-label">Message</label>
                    <textarea
                        className="form-control"
                        name="message"
                        rows="3"
                        {...formik.getFieldProps('message')}
                    />
                    {formik.errors.message && formik.touched.message ? (
                        <Alert className="mt-3" variant="danger">
                            {formik.errors.message}
                        </Alert>
                    ) : null}
                </div>
                <button type="submit" className="btn btn-primary mt-2">Submit</button>
            </form>
        </>
    );
}

export default Contact;