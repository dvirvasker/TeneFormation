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

import { useState } from "react";

// @mui material components
import Grid from "@mui/material/Grid";
// import Icon from "@mui/material/Icon";
import { Dialog, DialogContent } from "@mui/material";

// Material Dashboard 2 React components
import MDBox from "components/MDBox";

// Material Dashboard 2 React example components
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import PieChart from "examples/Charts/PieChart";
import HorizontalBarChart from "examples/Charts/BarCharts/HorizontalBarChart";
import MDTypography from "components/MDTypography";
import MaintenanceMilitaryForm from "layouts/Forms/kshirotMisgrot/MaintenanceMilitaryForm";
import MaintenanceCivilForm from "layouts/Forms/kshirotMisgrot/MaintenanceCivilForm";
import HoliyotForm from "layouts/Forms/kshirotMisgrot/HoliyotForm";
// import MDProgress from "components/MDProgress";
import MDCircularProgress from "components/MDCircularProgress";
// import CircularProgress from "@mui/material/CircularProgress";
// import MDButton from "components/MDButton";

// Dashboard components
import VerticalBarChart from "examples/Charts/BarCharts/VerticalBarChart";

function Dashboard() {
  const [maintenanceMilitary, setMaintenanceMilitary] = useState(false);
  const [maintenanceCivil, setMaintenanceCivil] = useState(false);
  const [holiyot, setHoliyot] = useState(false);

  const addMaintenanceMilitaryFile = () => (
    <Dialog
      px={5}
      open={maintenanceMilitary}
      onClose={() => setMaintenanceMilitary(false)}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
    >
      <MDBox variant="gradient" bgColor="mekatnar" coloredShadow="mekatnar" borderRadius="l">
        <DialogContent>
          <MaintenanceMilitaryForm task="create" />
        </DialogContent>
      </MDBox>
    </Dialog>
  );
  const addMaintenanceCivilFile = () => (
    <Dialog
      px={5}
      open={maintenanceCivil}
      onClose={() => setMaintenanceCivil(false)}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
    >
      <MDBox variant="gradient" bgColor="mekatnar" coloredShadow="mekatnar" borderRadius="l">
        <DialogContent>
          <MaintenanceCivilForm task="create" />
        </DialogContent>
      </MDBox>
    </Dialog>
  );
  const addHoliyotFile = () => (
    <Dialog
      px={5}
      open={holiyot}
      onClose={() => setHoliyot(false)}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
    >
      <MDBox variant="gradient" bgColor="mekatnar" coloredShadow="mekatnar" borderRadius="l">
        <DialogContent>
          <HoliyotForm task="create" />
        </DialogContent>
      </MDBox>
    </Dialog>
  );

  const dashboard = () => (
    <>
      <MDBox py={3}>
        <MDBox bgColor="light" borderRadius="lg" variant="gradient" opacity={3} p={3}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6} lg={3}>
              <MDTypography variant="h4" color="mekatnar">
                אחזקה צבאית
              </MDTypography>
              {/* <Grid container py={2}>
                <MDButton
                  variant="gradient"
                  onClick={() => setMaintenanceMilitary(true)}
                  size="medium"
                  color="mekatnar"
                >
                  <Icon>edit</Icon> טופס אחזקה צבאית
                </MDButton>
              </Grid> */}
              {/* <Grid container>
                <MDButton
                  variant="gradient"
                  onClick={() => setHoliyot(true)}
                  size="medium"
                  color="primary"
                >
                  <Icon>edit</Icon> טופס חוליות
                </MDButton>
              </Grid> */}
            </Grid>
            <Grid item xs={12} md={6} lg={3}>
              <MDTypography variant="h6" color="mekatnar">
                אחוז כשירות
              </MDTypography>
              <MDCircularProgress value="75" variant="gradient" label />
            </Grid>
            <Grid item xs={12} md={6} lg={3}>
              <MDTypography variant="h4" color="info">
                אחזקה אזרחית
              </MDTypography>
              {/* <Grid container py={4}>
                <MDButton
                  variant="gradient"
                  onClick={() => setMaintenanceCivil(true)}
                  size="medium"
                  color="info"
                >
                  <Icon>edit</Icon> טופס אחזקה אזרחית
                </MDButton>
              </Grid> */}
            </Grid>
            <Grid item xs={12} md={6} lg={3}>
              <MDTypography variant="h6" color="info">
                אחוז כשירות
              </MDTypography>
              <MDCircularProgress value="75" variant="gradient" label />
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
                title="אחזקה צבאית"
                description="נתוני אחזקה צבאית"
                chart={{
                  labels: ["צק''חים", "תווך אוגדתי", "אגד טנ''א ומרחבים", "יח' מטכ''ליות", "עתודה"],
                  datasets: [
                    {
                      label: "אחוז",
                      color: "mekatnar",
                      data: [15, 20, 12, 60, 20, 15],
                    },
                  ],
                }}
              />
            </Grid>
            <Grid item xs={12} md={6} lg={6}>
              <VerticalBarChart
                icon={{ color: "info", component: "leaderboard" }}
                title="אחזקה אזרחית"
                description="נתוני אחזקה אזרחית"
                chart={{
                  labels: [
                    "בט''ש וקרבי",
                    "משאיות ומנהלה",
                    "צמ''ה ומ''י",
                    "מרכז הובלה",
                    "פיקוד העורף",
                    "חט''ל",
                    "מש''א",
                    "מרה''ס",
                  ],
                  datasets: [
                    {
                      label: "אחוז",
                      color: "info",
                      data: [15, 20, 12, 60, 20, 15, 100, 89],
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
            <Grid item xs={12} md={6} lg={2}>
              <PieChart
                icon={{ color: "mekatnar", component: "pie_chart" }}
                title="מופעלים"
                description="באחזקה צבאית"
                chart={{
                  labels: ["מרכזי הזמנות", "יחס''ם", "פקל''ד ומסייעת", "יחידות מטכ''ליות"],
                  datasets: {
                    label: "מופעלים",
                    backgroundColors: ["success", "primary", "dark", "secondary"],
                    data: [15, 20, 12, 60],
                  },
                }}
              />
            </Grid>
            <Grid item xs={12} md={6} lg={4}>
              <HorizontalBarChart
                icon={{ color: "mekatnar", component: "leaderboard" }}
                title="חוליות מטכ''ליות"
                description="נתוני חוליות מטכ''ליות"
                chart={{
                  labels: ["חט''ל", "רפ''ט", "אגד", "מש''א"],
                  datasets: [
                    {
                      label: "אחוז",
                      color: "dark",
                      data: [15, 20, 12, 60, 20, 15],
                    },
                  ],
                }}
              />
            </Grid>
            <Grid item xs={12} md={6} lg={6}>
              <HorizontalBarChart
                icon={{ color: "info", component: "leaderboard" }}
                title="מופעלים"
                description="באחזקה אזרחית"
                chart={{
                  labels: ["קרטפילר וזוקו", "מכפילי כוח", "תוספת חוזית", "מפעלים מרותקים"],
                  datasets: [
                    {
                      label: "Sales by age",
                      color: "dark",
                      data: [15, 20, 72, 60],
                    },
                  ],
                }}
              />
            </Grid>
          </Grid>
        </MDBox>
      </MDBox>
    </>
  );

  return (
    <DashboardLayout>
      <DashboardNavbar />
      {addMaintenanceMilitaryFile()}
      {addMaintenanceCivilFile()}
      {addHoliyotFile()}
      {dashboard()}
      <Footer />
    </DashboardLayout>
  );
}

export default Dashboard;
