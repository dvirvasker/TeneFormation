/* eslint-disable no-self-assign */
/* eslint-disable react/jsx-boolean-value */
/* eslint-disable no-underscore-dangle */
/* eslint-disable no-param-reassign */
/* eslint-disable react/jsx-no-useless-fragment */
/* eslint-disable import/no-unresolved */
/* eslint-disable no-lonely-if */
/* eslint-disable camelcase */
/* eslint-disable prettier/prettier */
/* eslint-disable no-console */
/* eslint-disable react/no-array-index-key */
/* eslint-disable react/function-component-definition */
/* eslint-disable react/no-unstable-nested-components */
/* eslint-disable react/no-unescaped-entities */
/* eslint-disable no-use-before-define */
/* eslint-disable react/button-has-type */
/* eslint-disable react/jsx-no-bind */
/* eslint-disable consistent-return */
/* eslint-disable import/newline-after-import */
/* eslint-disable import/no-extraneous-dependencies */
/* eslint-disable no-unused-vars */
// TODO check mult-files
// Material Dashboard 2 React components
import Icon from "@mui/material/Icon";
import MDBox from "components/MDBox";
import MDButton from "components/MDButton";
import MDTypography from "components/MDTypography";

import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, Navigate, Outlet } from "react-router-dom";
// import { Upload } from "antd-upload";
// import { multipleFilesUpload } from "../../data/api";

import { useDropzone } from "react-dropzone";
import { Icons, ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  // Button,
  Card,
  CardBody,
  CardHeader,
  Col,
  Container,
  Form,
  FormGroup,
  FormText,
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  Label,
  Row,
} from "reactstrap";

// Material Dashboard 2 React Components
import {
  Autocomplete,
  Dialog,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Modal,
  Select,
  TextField,
} from "@mui/material";

// user and auth import
import { authenticate, isAuthenticated, signin } from "auth/index";
const { user } = isAuthenticated();

export default function HoliyaRequestForm() {
  const [archiveData, setArchiveData] = useState([]);
  const [checkData, setCheckData] = useState("update");
  const [data, setData] = useState({
    personalnumber: user.personalnumber,
    urgent: false,

    date_need: new Date().toISOString(),

    batashVeKravi: "",
    trucksAndMinhala: "",
    ztmaVeMi: "",
    merkazHovala: "",
    pikudHaoref: "",
    hatal: "",
    masha: "",
    maharas: "",

    krtfilerVeZoko: "",
    machpileKoach: "",
    tosefetHozit: "",
    mifalimMerotakim: "",

    error: false,
    successmsg: false,
    loading: false,
    NavigateToReferrer: false,
  });

  function handleChange(evt) {
    const { value } = evt.target;
    setData({ ...data, [evt.target.name]: value });
  }

  const onSubmit = (event) => {
    event.preventDefault();
    if (CheckFormData(event)) {
      SendFormData(event);
    }
  };
  const CheckFormData = () => {
    let flag = true;
    const ErrorReason = [];

    if (!data.date_need) {
      flag = false;
      ErrorReason.push(" תאריך ריק ");
    }
    if (data.personalnumber === "" || data.personalnumber === undefined) {
      flag = false;
      ErrorReason.push("  מספר אישי ריק");
    }

    if (flag !== true) {
      ErrorReason.forEach((reason) => {
        toast.error(reason);
        return false;
      });
    } else {
      return true;
    }
  };

  const SendFormData = (event) => {
    event.preventDefault();
    setData({
      ...data,
      loading: true,
      successmsg: false,
      error: false,
      NavigateToReferrer: false,
    });
    const requestData = {
      batashVeKravi: data.batashVeKravi,
      trucksAndMinhala: data.trucksAndMinhala,
      ztmaVeMi: data.ztmaVeMi,
      merkazHovala: data.merkazHovala,
      pikudHaoref: data.pikudHaoref,
      hatal: data.hatal,
      masha: data.masha,
      maharas: data.maharas,

      krtfilerVeZoko: data.krtfilerVeZoko,
      machpileKoach: data.machpileKoach,
      tosefetHozit: data.tosefetHozit,
      mifalimMerotakim: data.mifalimMerotakim,

      personalnumber: data.personalnumber,
      date_need: data.date_need,
    };

    console.log(checkData);
    console.log(requestData);
    console.log(archiveData);
    axios
      .post(`http://localhost:5000/TapiTableApi/Civilindustry/${checkData}`, requestData)
      .then((response) => {
        // toast.success(`הטופס נשלח בהצלחה`);
        console.log(response.data);
        if (checkData === "update") {
          axios
            .post(`http://localhost:5000/TapiTableApi/CivilindustryArchive/add`, archiveData)
            .then((res) => {
              // toast.success(`הטופס נשלח בהצלחה`);
              console.log(res.data);
            })
            .catch((error) => {
              // console.log(error);
              setData({
                ...data,
                errortype: error.response,
                loading: false,
                error: true,
                NavigateToReferrer: false,
              });
            });
        }
        setData({
          ...data,
          loading: false,
          error: false,
          successmsg: true,
          NavigateToReferrer: true,
        });
      })
      .catch((error) => {
        // console.log(error);
        setData({
          ...data,
          errortype: error.response,
          loading: false,
          error: true,
          NavigateToReferrer: false,
        });
      });
  };

  const handleCloseSuccsecModal = () => {
    setData({ ...data, loading: false, error: false, successmsg: false, NavigateToReferrer: true });
  };
  const handleCloseLoadingModal = () => {
    setData({ ...data, loading: false });
  };
  const handleCloseErrorModal = () => {
    setData({
      ...data,
      loading: false,
      error: false,
      successmsg: false,
      NavigateToReferrer: false,
    });
  };
  const NavigateUser = () => {
    if (data.NavigateToReferrer) {
      window.location.href = window.location.href;
      return <Navigate to="/kshirotMisgrot" />;
    }
  };

  useEffect(() => {
    axios
      .get(`http://localhost:5000/TapiTableApi/Civilindustry/`)
      .then(async (response) => {
        console.log(response.data);
        if (response.data !== null) {
          setData({
            ...data,
            batashVeKravi: response.data.batashVeKravi,
            trucksAndMinhala: response.data.trucksAndMinhala,
            ztmaVeMi: response.data.ztmaVeMi,
            merkazHovala: response.data.merkazHovala,
            pikudHaoref: response.data.pikudHaoref,
            hatal: response.data.hatal,
            masha: response.data.masha,
            maharas: response.data.maharas,

            krtfilerVeZoko: response.data.krtfilerVeZoko,
            machpileKoach: response.data.machpileKoach,
            tosefetHozit: response.data.tosefetHozit,
            mifalimMerotakim: response.data.mifalimMerotakim,
          });
          setArchiveData(response.data);
        } else {
          setCheckData("add");
        }
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  const showSuccess = () => (
    <Dialog
      open={data.successmsg}
      onClose={handleCloseSuccsecModal}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
    >
      <MDBox
        variant="gradient"
        bgColor="mekatnar"
        coloredShadow="mekatnar"
        borderRadius="l"
        // mx={2}
        // mt={2}
        p={3}
        // mb={2}
        textAlign="center"
      >
        <MDTypography variant="h1" fontWeight="medium" color="white" mt={1}>
          טופס אחזקה צבאית עודכן{" "}
        </MDTypography>

        <DialogContent>
          <MDTypography variant="h4" fontWeight="medium" color="white" mt={1}>
            אישור
          </MDTypography>
        </DialogContent>
      </MDBox>
    </Dialog>
  );
  const showError = () => (
    <Dialog
      open={data.error}
      onClose={handleCloseErrorModal}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
    >
      <MDBox
        variant="gradient"
        bgColor="error"
        coloredShadow="error"
        borderRadius="l"
        // mx={2}
        // mt={2}
        p={3}
        // mb={2}
        textAlign="center"
      >
        <MDTypography variant="h1" fontWeight="medium" color="white" mt={1}>
          שגיאה בשליחת הטופס
        </MDTypography>

        <DialogContent>
          <MDTypography variant="h6" fontWeight="medium" color="white" mt={1}>
            אנא נסה שנית מאוחר יותר
          </MDTypography>
        </DialogContent>
      </MDBox>
    </Dialog>
  );
  const showLoading = () => (
    <Dialog
      open={data.loading}
      onClose={handleCloseLoadingModal}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
    >
      <MDBox
        variant="gradient"
        bgColor="mekatnar"
        coloredShadow="mekatnar"
        borderRadius="l"
        // mx={2}
        // mt={2}
        p={3}
        px={5}
        // mb={2}
        textAlign="center"
      >
        <MDTypography variant="h1" fontWeight="medium" color="white" mt={1}>
          בטעינה
        </MDTypography>

        <DialogContent>
          <MDTypography variant="h5" fontWeight="medium" color="white" mt={1}>
            שליחת הטופס תיקח מספר רגעים...
          </MDTypography>
        </DialogContent>
      </MDBox>
    </Dialog>
  );

  const holiyaRequestForm = () => (
    <Container className="" dir="rtl">
      <Row className="justify-content-center">
        <Col lg="12" md="12">
          <Card className="shadow border-0">
            <CardBody className="px-lg-12 py-lg-12">
              <MDBox
                variant="gradient"
                bgColor="mekatnar"
                borderRadius="lg"
                coloredShadow="mekatnar"
                mx={2}
                mt={-3}
                p={3}
                mb={2}
                textAlign="center"
              >
                <MDTypography variant="h4" fontWeight="medium" color="white" mt={1}>
                  אחזקה צבאית{" "}
                </MDTypography>
              </MDBox>
              <Form style={{ textAlign: "right", paddingBottom: "5%" }} role="form">
                <FormGroup style={{ textAlign: "right", padding: "10%", border: "10%" }}>
                  <Row>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                        padding: "10%",
                      }}
                    >
                      <h6 style={{}}>בט''ש וקרבי</h6>
                      <Input
                        placeholder="בט''ש וקרבי"
                        type="number"
                        min={0}
                        max={100}
                        name="batashVeKravi"
                        value={data.batashVeKravi}
                        onChange={handleChange}
                      />
                    </Col>
                  </Row>
                  <Row>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                        padding: "10%",
                      }}
                    >
                      <h6 style={{}}>משאיות ומנהלה</h6>
                      <Input
                        placeholder="משאיות ומנהלה"
                        type="number"
                        min={0}
                        max={100}
                        name="trucksAndMinhala"
                        value={data.trucksAndMinhala}
                        onChange={handleChange}
                      />
                    </Col>
                  </Row>
                  <Row>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                        padding: "10%",
                      }}
                    >
                      <h6 style={{}}>צמ''ה ומ''י</h6>
                      <Input
                        placeholder="צמ''ה ומ''י"
                        type="number"
                        min={0}
                        max={100}
                        name="ztmaVeMi"
                        value={data.ztmaVeMi}
                        onChange={handleChange}
                      />
                    </Col>
                  </Row>
                  <Row>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                        padding: "10%",
                      }}
                    >
                      <h6 style={{}}>מרכז הובלה</h6>
                      <Input
                        placeholder="מרכז הובלה"
                        type="number"
                        min={0}
                        max={100}
                        name="merkazHovala"
                        value={data.merkazHovala}
                        onChange={handleChange}
                      />
                    </Col>
                  </Row>
                  <Row>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                        padding: "10%",
                      }}
                    >
                      <h6 style={{}}>פיקוד העורף</h6>
                      <Input
                        placeholder="פיקוד העורף"
                        type="number"
                        min={0}
                        max={100}
                        name="pikudHaoref"
                        value={data.pikudHaoref}
                        onChange={handleChange}
                      />
                    </Col>
                  </Row>
                  <Row>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                        padding: "10%",
                      }}
                    >
                      <h6 style={{}}>חט''ל</h6>
                      <Input
                        placeholder="חט''ל"
                        type="number"
                        min={0}
                        max={100}
                        name="hatal"
                        value={data.hatal}
                        onChange={handleChange}
                      />
                    </Col>
                  </Row>
                  <Row>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                        padding: "10%",
                      }}
                    >
                      <h6 style={{}}>מש''א</h6>
                      <Input
                        placeholder="מש''א"
                        type="number"
                        min={0}
                        max={100}
                        name="masha"
                        value={data.masha}
                        onChange={handleChange}
                      />
                    </Col>
                  </Row>
                  <Row>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                        padding: "10%",
                      }}
                    >
                      <h6 style={{}}>מרה''ס</h6>
                      <Input
                        placeholder="מרה''ס"
                        type="number"
                        min={0}
                        max={100}
                        name="maharas"
                        value={data.maharas}
                        onChange={handleChange}
                      />
                    </Col>
                  </Row>
                </FormGroup>
                <FormGroup>
                  <Row>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                        padding: "10%",
                      }}
                    >
                      <h6 style={{}}>קרטפילר וזוקו</h6>
                      <Input
                        placeholder="קרטפילר וזוקו"
                        type="number"
                        min={0}
                        max={100}
                        name="krtfilerVeZoko"
                        value={data.krtfilerVeZoko}
                        onChange={handleChange}
                      />
                    </Col>
                  </Row>
                  <Row>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                        padding: "10%",
                      }}
                    >
                      <h6 style={{}}>מכפילי כוח</h6>
                      <Input
                        placeholder="מכפילי כוח"
                        type="number"
                        min={0}
                        max={100}
                        name="machpileKoach"
                        value={data.machpileKoach}
                        onChange={handleChange}
                      />
                    </Col>
                  </Row>
                  <Row>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                        padding: "10%",
                      }}
                    >
                      <h6 style={{}}>תוספת חוזית</h6>
                      <Input
                        placeholder="תוספת חוזית"
                        type="number"
                        min={0}
                        max={100}
                        name="tosefetHozit"
                        value={data.tosefetHozit}
                        onChange={handleChange}
                      />
                    </Col>
                  </Row>
                  <Row>
                    <Col
                      style={{
                        justifyContent: "right",
                        alignContent: "right",
                        textAlign: "right",
                        padding: "10%",
                      }}
                    >
                      <h6 style={{}}>מפעלים מרותקים</h6>
                      <Input
                        placeholder="מפעלים מרותקים"
                        type="number"
                        min={0}
                        max={100}
                        name="mifalimMerotakim"
                        value={data.mifalimMerotakim}
                        onChange={handleChange}
                      />
                    </Col>
                  </Row>
                </FormGroup>

                <div className="text-center">
                  <MDButton
                    color="mekatnar"
                    size="large"
                    onClick={onSubmit}
                    className="btn-new-blue"
                    type="submit"
                  >
                    עדכן טופס חוליות
                    <Icon fontSize="small">upload</Icon>&nbsp;
                  </MDButton>
                </div>
              </Form>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );

  return (
    <MDBox>
      {/* //! fot the pop up warning windoes */}
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
      {showError()}
      {showSuccess()}
      {showLoading()}
      {NavigateUser()}

      {holiyaRequestForm()}
      <Outlet />
    </MDBox>
  );
}
