/* eslint-disable react/no-unescaped-entities */
/* eslint-disable react/no-array-index-key */
/* eslint-disable react/function-component-definition */
/* eslint-disable no-nested-ternary */
/* eslint-disable no-return-assign */
/* eslint-disable prefer-const */
/* eslint-disable react/jsx-boolean-value */
/* eslint-disable prettier/prettier */
/* eslint-disable no-unused-vars */
/**
=========================================================
* Material Dashboard 2 React - v2.1.0
=========================================================

* Product Page: https://www.creative-tim.com/product/material-dashboard-react
* Copyright 2022 Creative Tim (https://www.creative-tim.com)

Coded by www.creative-tim.com

 =========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/

// @mui material components
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";

// Material Dashboard 2 React components
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";

// Material Dashboard 2 React example components
import Footer from "examples/Footer";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import DataTable from "examples/Tables/DataTable";

// Data
import {
  Dialog,
  DialogContent,
  FormControl,
  Icon,
  InputLabel,
  MenuItem,
  Select,
} from "@mui/material";
import adminManagementData from "layouts/tables/data/userManagementTable";
import { useEffect, useState } from "react";

import { authenticate, isAuthenticated, signin } from "auth/index";
import axios from "axios";
import AppThumnailCard from "examples/Cards/AppThumnailCard";
import ImgDoughnutChart from "examples/Charts/DoughnutCharts/ImgDoughnutChart";
import { Navigate, Outlet } from "react-router-dom";
import { CardBody, Col, Container, Form, FormGroup, FormText, Input, Label, Row } from "reactstrap";

import Img3 from "assets/images/unitsimg/pikudmerkaz.png";
import Img2 from "assets/images/unitsimg/pikudtzafon.png";
import MDButton from "components/MDButton";
import DefaultInfoCard from "examples/Cards/InfoCards/DefaultInfoCard";
import SimpleInfoCard from "examples/Cards/InfoCards/SimpleInfoCard";
import ComplexStatisticsCard from "examples/Cards/StatisticsCards/ComplexStatisticsCard";
import HorizontalBarChart from "examples/Charts/BarCharts/HorizontalBarChart";
import VerticalBarChart from "examples/Charts/BarCharts/VerticalBarChart";
import VerticalBarChartStacked from "examples/Charts/BarCharts/VerticalBarChartStacked";
import CasualtiesFamilyForm from "layouts/Forms/CasualtiesFamilyForms/CasualtiesFamilyForm";
// import DashboardHeader from "../components/DashboardHeader";
import DamagedtoolsForm from "layouts/Forms/damagedtools/damagedtoolsForm";
import DamagedtoolsFormDB from "layouts/Forms/damagedtools/damagedtoolsFormDB";

const damagedtoolsDashbord = () => {
  const [toAddFile, setToAddFile] = useState(false);
  const [num, setNum] = useState("");
  const { user } = isAuthenticated();

  useEffect(() => {
    axios
      .get(`http://localhost:5000/TapiTableApi/damagedtools/`)
      .then((response) => {
        console.log(response.data.length);
        setNum(response.data.length);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const addFile = () => (
    <Dialog
      px={5}
      open={toAddFile}
      onClose={() => setToAddFile(false)}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
      // fullWidth={true}
      maxWidth="xl"
    >
    
        <MDBox variant="gradient" bgColor="mekatnar" coloredShadow="mekatnar" borderRadius="l">
          <DialogContent>{num > 0 ? <DamagedtoolsFormDB /> : <DamagedtoolsForm />}</DialogContent>
        </MDBox>
    </Dialog>
  );
  const dashbord = () => (
    <MDBox py={1.5}>
      <MDBox mb={4}>
        <MDTypography variant="h3" fontWeight="medium" textGradient color="mekatnar">
          כלים פגועים
        </MDTypography>
      </MDBox>
      {/* <MDBox bgColor="mekatnar" opacity={0.95} borderRadius="lg" mb={5}> */}
      <MDBox bgColor="grey-600" borderRadius="lg" pb={1} mb={5}>
        <Grid container sx={{ justifyContent: "space-evenly" }} spacing={2}>
          <Grid item xs={6} md={4} lg={2}>
            <MDBox mb={1.5}>
              <SimpleInfoCard
                // icon="account_balance"
                title="סך כלים פגועים (מצטבר)"
                // description="Belong Interactive"
                value={212}
              />
            </MDBox>
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MDBox mb={1.5}>
              <SimpleInfoCard
                // icon="account_balance"
                title="מתוכם הוכשרו"
                // description="Belong Interactive"
                value={139}
              />
            </MDBox>
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MDBox mb={1.5}>
              <SimpleInfoCard
                // icon="account_balance"
                title="בטיפול"
                // description="Belong Interactive"
                value={60}
              />
            </MDBox>
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MDBox mb={1.5}>
              <SimpleInfoCard
                // icon="account_balance"
                title="הושבתו"
                // description="Belong Interactive"
                value={13}
              />
            </MDBox>
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MDBox mb={1.5}>
              <SimpleInfoCard
                // icon="account_balance"
                title="נדרש חילוץ"
                // description="Belong Interactive"
                value={0}
              />
            </MDBox>
          </Grid>
        </Grid>
      </MDBox>
      <Grid container sx={{ justifyContent: "space-evenly" }} spacing={2}>
        <Grid item xs={12} md={6} lg={6}>
          <MDBox mb={3}>
            <VerticalBarChartStacked
              icon={{ color: "success", component: "leaderboard" }}
              title="עד תמרון"
              chart={{
                labels: ["טנקים", 'מלא"ר/גינס', "נמר", "דחפור", 'חס"צ'],

                datasets: [
                  {
                    label: "נותרו",
                    color: "success",
                    data: [7, 0, 2, 2, 0],
                  },
                  {
                    label: "הוכשרו",
                    color: "error",
                    data: [13, 6, 13, 4, 2],
                    // data: [172, 282, 90, 121, 379],
                  },
                ],
              }}
            />
          </MDBox>
        </Grid>
        <Grid item xs={12} md={6} lg={6}>
          <MDBox mb={3}>
            <VerticalBarChartStacked
              icon={{ color: "success", component: "leaderboard" }}
              title="מתחילת התמרון"
              chart={{
                labels: ["טנקים", 'מלא"ר/גינס', "נמר", "דחפור", 'חס"צ'],

                datasets: [
                  {
                    label: "נותרו",
                    color: "error",
                    data: [24, 0, 19, 10, 9],
                  },
                  {
                    label: "הוכשרו",
                    color: "success",
                    data: [51, 7, 15, 20, 8],
                    // data: [172, 282, 90, 121, 379],
                  },
                ],
              }}
            />
          </MDBox>
        </Grid>
        <Grid item xs={12} md={6} lg={6}>
          <MDBox mb={3}>
            <VerticalBarChartStacked
              icon={{ color: "success", component: "leaderboard" }}
              title='לפי סוג רק"ם'
              chart={{
                labels: ["טנקים", 'מלא"ר/גינס', "נמר", "דחפור", 'חס"צ'],

                datasets: [
                  // {
                  //   label: "כמות כלים",
                  //   color: "success",
                  //   barPercentage: 0.5,
                  //   barThickness: 6,
                  //   maxBarThickness: 8,
                  //   minBarLength: 2,
                  //   data: [10, 20, 30, 40, 50, 60, 70],
                  // },
                  {
                    label: "כלים פגועים",
                    color: "error",
                    data: [36, 50, 0, 4, 80],
                  },
                  {
                    label: "כמות כלים תקינים",
                    color: "success",
                    data: [136, 232, 90, 117, 299],
                    // data: [172, 282, 90, 121, 379],
                  },
                ],
              }}
            />
          </MDBox>
        </Grid>
        <Grid item xs={12} md={6} lg={6}>
          <MDBox mb={3}>
            <VerticalBarChartStacked
              icon={{ color: "success", component: "leaderboard" }}
              title='לפי מיקום הרק"ם'
              chart={{
                labels: ["במרחב הפיקוד", "אגד", 'מש"א', "קסרפילר"],

                datasets: [
                  // {
                  //   label: "כמות כלים",
                  //   color: "success",
                  //   barPercentage: 0.5,
                  //   barThickness: 6,
                  //   maxBarThickness: 8,
                  //   minBarLength: 2,
                  //   data: [10, 20, 30, 40, 50, 60, 70],
                  // },
                  {
                    label: "כלים פגועים",
                    color: "error",
                    data: [36, 50, 0, 4, 80],
                  },
                  {
                    label: "כמות כלים תקינים",
                    color: "success",
                    data: [136, 232, 90, 117, 299],
                    // data: [172, 282, 90, 121, 379],
                  },
                ],
              }}
            />
          </MDBox>
        </Grid>
        {/* <Grid item xs={12} md={6} lg={3}>
          <MDBox mb={3}>
            <ComplexStatisticsCard
              color="error"
              icon="clear"
              title="בקשות שנדחו ביממה האחרונה"
              count={5}
              percentage={{
                color: "success",
                label: `${new Date().toISOString().split("T")[0]}`,
              }}
            />
          </MDBox>
        </Grid> */}
      </Grid>
    </MDBox>
  );
  return (
    <DashboardLayout>
      <DashboardNavbar />
      {(user.admin === "0" || user.admin === "4") && (
      <MDButton
        variant="gradient"
        onClick={() => setToAddFile(true)}
        // onClick={() => {
        //   // setIsInfoPressed(true);
        //   // setpressedID(hozla._id);
        // }}
        circular="true"
        iconOnly="true"
        size="medium"
      >
        <Icon>add</Icon>
      </MDButton>
      )}
      {/* <DashboardHeader /> */}
      {dashbord()}
      {addFile()}
      <Outlet />
      <Footer />
    </DashboardLayout>
  );
};

export default damagedtoolsDashbord;
