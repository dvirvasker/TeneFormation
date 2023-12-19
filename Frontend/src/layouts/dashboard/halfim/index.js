/* eslint-disable prettier/prettier */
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
/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";

// @mui material components
import Grid from "@mui/material/Grid";
import Icon from "@mui/material/Icon";
import { Dialog, DialogContent } from "@mui/material";
import { setMiniSidenav, setOpenConfigurator, useMaterialUIController } from "context";

// Material Dashboard 2 React components
import MDBox from "components/MDBox";

// Material Dashboard 2 React example components
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import DataTable from "examples/Tables/DataTable";
import HorizontalBarChart from "examples/Charts/BarCharts/HorizontalBarChart";
import MDTypography from "components/MDTypography";
import ImgDoughnutChart from "examples/Charts/DoughnutCharts/ImgDoughnutChart";
import HalfimForm from "layouts/Forms/halfim/halfimForm";
import SimpleInfoCard from "examples/Cards/InfoCards/SimpleInfoCard";
import MDButton from "components/MDButton";

// Dashboard components
import VerticalBarChart from "examples/Charts/BarCharts/VerticalBarChart";

// user and auth import
import { authenticate, isAuthenticated, signin } from "auth/index";
import axios from "axios";
import Img3 from "assets/images/unitsimg/pikodDarom.png";
import Img2 from "assets/images/unitsimg/pikudtzafon.png";

const { user } = isAuthenticated();

function Dashboard() {
  const [halfimDate, setHalfimDate] = useState("1900-01-01T00:01");
  const [halfimData, setHalfimData] = useState({
    ztakahim: "",
    tvachOgdati: "",
    egedTeneVeMerhavim: "",
    matkaliyot: "",
    atoda: "",

    reservationCenters: "",
    yachsam: "",
    pakladVeMesayat: "",
    unitsMatkaliyot: "",
  });

  const [halfim, setHalfim] = useState(false);

  const ksirotColor = (num) => {
    const value = Math.round(num);
    let color = "";
    if (value >= 0 && value <= 59) {
      color = "error";
    } else if (value >= 60 && value <= 79) {
      color = "warning";
    } else if (value >= 80 && value <= 100) {
      color = "success";
    }
    return [color];
  };

  const dateUpdate = (date1) => {
    const newestDate = date1;
    return `${newestDate.slice(0, 10)} ${newestDate.slice(11, 16)}`;
  };

  const addHalfimFile = () => (
    <Dialog
      px={5}
      open={halfim}
      onClose={() => setHalfim(false)}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
      maxWidth="xl"
    >
      <MDBox variant="gradient" bgColor="mekatnar" coloredShadow="mekatnar" borderRadius="l">
        <DialogContent>
          <HalfimForm />
        </DialogContent>
      </MDBox>
    </Dialog>
  );

  const dashboard = () => (
    <>
      {user.admin === "0" || user.admin === "6" ? (
        <MDButton onClick={() => setHalfim(true)} color="mekatnar" iconOnly>
          <Icon>add</Icon>
        </MDButton>
      ) : null}

      <MDBox py={3}>
        {halfimDate !== "1900-01-01T00:01" && (
          <MDTypography variant="h6" textGradient color="secondary">
            עדכון אחרון:
            {dateUpdate(halfimDate)}
          </MDTypography>
        )}
        <MDTypography variant="h4" color="mekatnar">
          חלפים
        </MDTypography>
        <MDBox bgColor="grey-700" borderRadius="lg" pb={1} mb={5} mt={5}>
          <Grid container sx={{ justifyContent: "space-evenly" }} spacing={2}>
            <Grid item xs={6} md={4} lg={2}>
              <MDBox mb={1}>
                <SimpleInfoCard title="סך כלים עומדים על ח''ח" value="76" />
              </MDBox>
            </Grid>
            <Grid item xs={6} md={4} lg={2}>
              <MDBox mb={1}>
                <SimpleInfoCard title="פריטים במלאי 0" value="32" />
              </MDBox>
            </Grid>
            <Grid item xs={6} md={4} lg={2}>
              <MDBox mb={1}>
                <SimpleInfoCard title="כלים ששימשו להנצלת חלפים" value="65" />
              </MDBox>
            </Grid>
            <Grid item xs={6} md={4} lg={2}>
              <MDBox mb={1}>
                <SimpleInfoCard title="כלים שהוחזרו מבלוק 2" value="66" />
              </MDBox>
            </Grid>
          </Grid>
        </MDBox>
      </MDBox>
      <MDBox py={3}>
        <MDBox>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6} lg={6}>
              <VerticalBarChart
                icon={{ color: "mekatnar", component: "leaderboard" }}
                title="פלטפורמות"
                description="עומד על ח''ח"
                chart={{
                  labels: [
                    "סימן 4",
                    "מלא''ר/גינס",
                    "סימן 3",
                    "נמר",
                    "פומה",
                    "אכזרית",
                    "דחפורים",
                    "תומ''ת",
                    "האמר",
                  ],
                  datasets: [
                    {
                      label: "אחוז",
                      color: "mekatnar",
                      data: [76, 76, 67, 56, 65, 76, 69, 52, 15],
                    },
                  ],
                }}
              />
            </Grid>
            <Grid item xs={12} md={6} lg={6}>
              <HorizontalBarChart
                icon={{ color: "mekatnar", component: "leaderboard" }}
                title="כלים עומדים"
                description="בפילוח אוגדות מתמרנות"
                chart={{
                  labels: ["אוגדה 98", "טוגדה 143", "אוגדה 252", "אוגדה 36", "אוגדה 162"],
                  datasets: [
                    {
                      label: "כמות",
                      color: "dark",
                      data: [52, 56, 87, 23, 43],
                    },
                  ],
                }}
              />
            </Grid>
          </Grid>
        </MDBox>
      </MDBox>
      <MDBox py={3}>
        <MDBox>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6} lg={5}>
              <DataTable
                entriesPerPage={false}
                noEndBorder={false}
                showTotalEntries={false}
                isSorted={false}
                table={{
                  columns: [
                    { Header: "פלטפורמה", accessor: "platform", width: "3%" },
                    { Header: "פערים עיקריים", accessor: "textArea", width: "30%" },
                  ],
                  rows: [
                    {
                      platform: "מרכבה ס 4",
                      textArea: "Data Coordiator",
                    },
                    {
                      platform: "מרכבה ס3",
                      textArea: "Payment Adjustment Coordinator",
                    },
                    {
                      platform: "תומת",
                      textArea: "Administrative Officer",
                    },
                    {
                      platform: "גינס",
                      textArea: "Help Desk Technician",
                    },
                    {
                      platform: "נמר",
                      textArea: "Help Desk Technician",
                    },
                    {
                      platform: "פומה",
                      textArea: "Account Representative II",
                    },
                    {
                      platform: "אכזרית",
                      textArea: "Professor",
                    },
                    {
                      platform: "דחפור",
                      textArea: "Design Engineer",
                    },
                  ],
                }}
              />
            </Grid>
            <Grid item xs={12} md={6} lg={3.5}>
              <MDTypography variant="h4" color="mekatnar">
                דרישות וניפוקים
              </MDTypography>
              <MDBox py={2}> </MDBox>

              <MDBox mb={3}>
                <ImgDoughnutChart
                  imag
                  title="פד''ם"
                  description=""
                  chart={{
                    labels: ["V", "X"],
                    datasets: {
                      label: "Projects",
                      backgroundColors: ["error", "light"],
                      data: [90, 100 - 90, 78],
                    },
                  }}
                  donatImg={Img3}
                />
              </MDBox>
            </Grid>
            <Grid item xs={12} md={6} lg={3.5}>
              <MDBox py={4}> </MDBox>
              <MDBox mb={3}>
                <ImgDoughnutChart
                  imag
                  title="פצ''ן"
                  description=""
                  chart={{
                    labels: ["V", "X"],
                    datasets: {
                      label: "Projects",
                      backgroundColors: ["error", "light"],
                      data: [90, 100 - 90, 72],
                    },
                  }}
                  donatImg={Img2}
                />
              </MDBox>
            </Grid>
          </Grid>
        </MDBox>
      </MDBox>
    </>
  );

  useEffect(async () => {
    // await axios
    //   .get(`http://localhost:5000/TapiTableApi/Holiyot/`)
    //   .then(async (response) => {
    //     console.log(response.data);
    //     if (response.data !== null) {
    //       setHalfimDate(response.data.date_update);
    //     }
    //   })
    //   .catch((error) => {
    //     console.error(error);
    //   });
  }, []);

  return (
    <DashboardLayout>
      <DashboardNavbar />
      {addHalfimFile()}
      {dashboard()}
      <Footer />
    </DashboardLayout>
  );
}

export default Dashboard;
