/* eslint-disable import/no-unresolved */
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
import DashboardHeader from "../components/DashboardHeader";

const NesoaShchikaDashbord = () => {
  const [toAddFile, setToAddFile] = useState(false);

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
        <DialogContent>
          <CasualtiesFamilyForm />
        </DialogContent>
      </MDBox>
    </Dialog>
  );
  const dashbord = () => (
    <MDBox py={1.5}>
      <MDBox mb={4}>
        <MDTypography variant="h3" fontWeight="medium" textGradient color="mekatnar">
          נסועה ושחיקה
        </MDTypography>
      </MDBox>
      {/* <MDBox bgColor="mekatnar" opacity={0.95} borderRadius="lg" mb={5}> */}
      <MDBox bgColor="grey-600" borderRadius="lg" pb={1} mb={5}>
        <MDTypography
          variant="h3"
          sx={{ justifySelf: "center" }}
          fontWeight="medium"
          // textGradient
          color="light"
          m={1}
        >
          ממוצע ק"מ לכלי ליום
        </MDTypography>
        <Grid container sx={{ justifyContent: "space-evenly" }} spacing={2}>
          <Grid item xs={6} md={4} lg={2}>
            <MDBox mb={1.5}>
              <SimpleInfoCard
                // icon="account_balance"
                title="סימן 4"
                // description="Belong Interactive"
                value={6.2}
              />
            </MDBox>
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MDBox mb={1.5}>
              <SimpleInfoCard
                // icon="account_balance"
                title="סימן 3"
                // description="Belong Interactive"
                value={6.8}
              />
            </MDBox>
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MDBox mb={1.5}>
              <SimpleInfoCard
                // icon="account_balance"
                title="נמר"
                // description="Belong Interactive"
                value={5.7}
              />
            </MDBox>
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MDBox mb={1.5}>
              <SimpleInfoCard
                // icon="account_balance"
                title="פומה"
                // description="Belong Interactive"
                value={7.8}
              />
            </MDBox>
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MDBox mb={1.5}>
              <SimpleInfoCard
                // icon="account_balance"
                title="אכזרית"
                // description="Belong Interactive"
                value={3.5}
              />
            </MDBox>
          </Grid>
        </Grid>
      </MDBox>
      <Grid container sx={{ justifyContent: "space-evenly" }} spacing={2}>
        <Grid item xs={12} md={6} lg={6}>
          <MDBox mb={3}>
            <VerticalBarChart
              icon={{ color: "info", component: "local_shipping" }}
              title='ק"מ ממוצע לכלי (מתחילת התמרון)'
              // description="Sales related to age average"
              chart={{
                labels: ["אכזרית", "פומה", "נמר", "סימן 3", "סימן 4"],
                datasets: [
                  {
                    label: "כמות",
                    color: "info",
                    data: [156, 261, 183, 199, 223],
                  },
                ],
              }}
            />
          </MDBox>
        </Grid>
        <Grid item xs={12} md={6} lg={6}>
          <MDBox mb={3}>
            <VerticalBarChart
              icon={{ color: "info", component: "local_shipping" }}
              title='שע"מ ממוצע לכלי (מתחילת התמרון)'
              // description="Sales related to age average"
              chart={{
                labels: ["דחפורים", "פומה", "נמר", "סימן 3", "סימן 4"],
                datasets: [
                  {
                    label: "כמות",
                    color: "dark",
                    data: [249, 206, 367, 172, 341],
                  },
                ],
              }}
            />
          </MDBox>
        </Grid>
        <Grid item xs={12} md={8} lg={8}>
          <MDBox mb={3}>
            <VerticalBarChartStacked
              icon={{ color: "success", component: "leaderboard" }}
              title="שחיקה מבצעית"
              chart={{
                labels: ["דחפורים", "נמר", "סימן 3 רמח", "סימן 3 בז", "סימן 4"],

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
        <Grid item xs={12} md={4} lg={4}>
          <MDBox mb={3}>
            <HorizontalBarChart
              icon={{ color: "info", component: "local_shipping" }}
              title="אחוז שחיקה לפי פלטפורמה"
              // description="Sales related to age average"
              chart={{
                labels: ["דחפורים", "נמר", "סימן 3 רמח", "סימן 3 בז", "סימן 4"],
                datasets: [
                  {
                    label: "אחוז שחיקה",
                    color: "black",
                    data: [21, 18, 9, 3, 21],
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
      {/* <DashboardHeader /> */}
      {dashbord()}
      {addFile()}
      <Outlet />
      <Footer />
    </DashboardLayout>
  );
};

export default NesoaShchikaDashbord;
