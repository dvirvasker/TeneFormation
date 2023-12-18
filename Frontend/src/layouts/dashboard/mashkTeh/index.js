/* eslint-disable react/self-closing-comp */
/* eslint-disable prettier/prettier */
/* eslint-disable no-unused-vars */
/* eslint-disable import/no-unresolved */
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
  responsiveFontSizes,
} from "@mui/material";
import adminManagementData from "layouts/tables/data/userManagementTable";
import { useEffect, useState } from "react";

import { authenticate, isAuthenticated, signin } from "auth/index";
import axios from "axios";
import AppThumnailCard from "examples/Cards/AppThumnailCard";
import ImgDoughnutChart from "examples/Charts/DoughnutCharts/ImgDoughnutChart";
import { Navigate, Outlet } from "react-router-dom";
import { CardBody, Col, Container, Form, FormGroup, FormText, Input, Label, Row } from "reactstrap";

import Img3 from "assets/images/unitsimg/pikodDarom.png";
import Img2 from "assets/images/unitsimg/pikudtzafon.png";
import MDButton from "components/MDButton";
import DefaultInfoCard from "examples/Cards/InfoCards/DefaultInfoCard";
import SimpleInfoCard from "examples/Cards/InfoCards/SimpleInfoCard";
import ComplexStatisticsCard from "examples/Cards/StatisticsCards/ComplexStatisticsCard";
import HorizontalBarChart from "examples/Charts/BarCharts/HorizontalBarChart";
import VerticalBarChart from "examples/Charts/BarCharts/VerticalBarChart";
import MashkTechForm from "layouts/Forms/MashkTehForms/MashkTechForm"
import MashkTechFormDB from "layouts/Forms/MashkTehForms/MashkTehFormDB"
import VerticalBarChartStacked from "examples/Charts/BarCharts/VerticalBarChartStacked";

const { user } = isAuthenticated();

const mashkTeh = () => {
    const [toAddFile, setToAddFile] = useState(false);
    const [toEditFile, setToEditFile] = useState(false);
    const [checkData, setCheckData] = useState("update");
    const [mashkTehDB, setMashkTehDB] = useState({
    hatcim: "",
    bkhas: "",
    malar: "",
    malarCars: "",
    departments_caza: "",
    migunim: "",
    Pergolas: "",

    pikodZafon_num: "",
    pikodDarom_num: "",

    raklar: "",
    lhat: "",
    nativ_hasra: "",
    robotics: "",
    barack: "",

    life_support: "",
    bow: "",
    windbreaker: "",
    hanit: "",

    dummy_platforms: "",
    rear_line_platforms: "",
    rock_pos: "",
    military_profession: "",
    outpost_defenses: "",
    });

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
            <MashkTechForm />
          </DialogContent>
        </MDBox>
      </Dialog>
    );

    const editAlert = () => (
      <Dialog
        px={5}
        open={toEditFile}
        onClose={() => { setToEditFile(false); }}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        maxWidth="xl"
      >
        <MDBox variant="gradient" bgColor="mekatnar" coloredShadow="mekatnar" borderRadius="l">
          <DialogContent>
            <MashkTechFormDB />
          </DialogContent>
        </MDBox>
      </Dialog>
    );
    const dashbord = () => (
      <>
      {user.admin === "0" || user.admin === "8"  ? (  
      <MDBox py={1.5}>
            <MDBox>
                {/* <MDTypography variant="h3" fontWeight="medium" textGradient color="mekatnar">
                    משקים מטכליים והמאמץ הטכנולוגי
                </MDTypography> */}
                    <MDButton
                  variant="gradient"
                  onClick={checkData === "add"? (() => setToAddFile(true)): (() => setToEditFile(true))}
                  size="large"
                  color="mekatnar"
                >
                  עדכן טופס
                  <Icon>add</Icon>    
                </MDButton>
            </MDBox>
        </MDBox>):null}

        
        <MDBox bgColor="grey-700" borderRadius="lg" pb={1} mb={5} mt={5}>
                <Grid container sx={{ justifyContent: "space-evenly"}} spacing={2}>
                    <Grid item xs={6} md={4} lg={1.5}>
                        <MDBox mb={1}>
                            <SimpleInfoCard
                                title ="חט''כים"
                                value={mashkTehDB.hatcim} />
                        </MDBox>
                    </Grid>
                    <Grid item xs={6} md={4} lg={1.5}>
                        <MDBox mb={1}>
                            <SimpleInfoCard
                                title="בק''ש"
                                value={mashkTehDB.bkhas} />
                        </MDBox>
                    </Grid>
                    <Grid item xs={6} md={4} lg={1.5}>
                        <MDBox mb={1}>
                            <SimpleInfoCard
                                title="מלא''ר"
                                value={mashkTehDB.malar} />
                        </MDBox>
                    </Grid>
                    <Grid item xs={6} md={4} lg={1.5}>
                        <MDBox mb={1}>
                            <SimpleInfoCard
                                title="ניידות מלא''ר"
                                value={mashkTehDB.malarCars} />
                        </MDBox>
                    </Grid>
                    <Grid item xs={6} md={4} lg={1.5}>
                        <MDBox mb={1}>
                            <SimpleInfoCard
                                title="מחלקות כאצ''ה"
                                value={mashkTehDB.departments_caza} />
                        </MDBox>
                    </Grid>
                    <Grid item xs={6} md={4} lg={1.5}>
                        <MDBox mb={1}>
                            <SimpleInfoCard
                                title="מיגונים"
                                value={mashkTehDB.migunim} />
                        </MDBox>
                    </Grid>
                    <Grid item xs={6} md={4} lg={1.5}>
                        <MDBox mb={1}>
                            <SimpleInfoCard
                                title="פרגולות"
                                value={mashkTehDB.Pergolas} />
                        </MDBox>
                    </Grid>

                </Grid>
            </MDBox>
      <Grid container sx={{ justifyContent: "space-evenly" }} spacing={2}>
        <Grid item xs={4} md={4} lg={4}>
        <MDBox mb={3}>
             <ImgDoughnutChart
            //     icon={{ color: "info", component: "leaderboard" }}
                 title="מערך האיסוף - פיקוד צפון"
                 description=""
                 chart={{
                   labels: ["V", "X"],
                   datasets: {
                     label: "Projects",
                     backgroundColors: ["success", "light"],
                     data: [mashkTehDB.pikodZafon_num , 100-mashkTehDB.pikodZafon_num],
                   },
                 }}
                 donatImg={Img2}
              />
          </MDBox>
        </Grid>
        <Grid item xs={12} md={8} lg={8}>
          <MDBox mb={3}>
            <VerticalBarChart
              icon={{ color: "mekatnar", component: "bar_chart_sharpIcon" }}
              title="קליטות אמל'''ח - פלטפורמות"
              // description="Sales related to age average"
              chart={{
                labels: ["ברק", "רובוטיקה", "נתיב העשרה", "לה''ט", "ציין ראקלר"],
                datasets: [
                  {
                    label: "כמות",
                    color: "mekatnar",
                    data: [mashkTehDB.barack, mashkTehDB.robotics, mashkTehDB.nativ_hasra, mashkTehDB.lhat, mashkTehDB.raklar],
                  },
                ],
              }}
            />
          </MDBox>
        </Grid>
        <Grid item xs={12} md={8} lg={4}>
        <MDBox mb={3}>
            <ImgDoughnutChart
              // icon={{ color: "info", component: "leaderboard" }}
              imag
                 title="מערך האיסוף - פיקוד דרום"
                description=" נתונים"
                chart={{
                  labels: ["V", "X"],
                  datasets: {
                    label: "Projects",
                    backgroundColors: ["error" , "light"],
                    data: [mashkTehDB.pikodDarom_num, 100 - mashkTehDB.pikodDarom_num],
                  },
                }}
                donatImg={Img3}
              />
         </MDBox>
        </Grid>
        <Grid item xs={12} md={4} lg={4}>
          <MDBox mb={3}>
            <HorizontalBarChart
              icon={{ color: "dark", component: "bar_chart_sharpIcon" }}
              title="קליטות אמל''ח - אמצעים טכנולוגיים"
              // description="Sales related to age average"
              chart={{
                labels: ["תומכת החיים", "קשת", " מעיל רוח ", "חנית"],
                datasets: [
                  {
                    label: "אמצעים טכנולוגיים",
                    color: "black",
                    data: [mashkTehDB.life_support, mashkTehDB.bow, mashkTehDB.windbreaker, mashkTehDB.hanit],
                  },
                ],
              }}
            />
          </MDBox>
        </Grid>
        <Grid item xs={12} md={4} lg={4}>
          <MDBox mb={3}>
            <HorizontalBarChart
              icon={{ color: "primary", component: "bar_chart_sharpIcon" }}
              title=" קליטות אמל''ח -רוק''ק"
              // description="Sales related to age average"
              chart={{
                labels: ["במות דמה", "במות קו אחורי", "עמדות רוק''ק  ", "הגנת מוצבים"],
                datasets: [
                  {
                    label: "אחוז שחיקה",
                    color: "dark",
                    data: [mashkTehDB.dummy_platforms, mashkTehDB.rear_line_platforms, mashkTehDB.rock_pos, mashkTehDB.outpost_defenses],
                  },
                ],
              }}
            />
          </MDBox>
        </Grid>
      </Grid>
     </>
    );
    useEffect(async () => {
      await axios
        .get(`http://localhost:5000/TapiTableApi/mashkTeh/`)
        .then(async (response) => {
          console.log(response.data);
          if (response.data !== null) {
            setMashkTehDB({
              ...mashkTehDB,
              hatcim: response.data.hatcim,
              bkhas: response.data.bkhas,
              malar: response.data.malar,
              malarCars: response.data.malarCars,
              departments_caza: response.data.departments_caza,
              migunim: response.data.migunim,
              Pergolas: response.data.Pergolas,
          
              pikodZafon_num: response.data.pikodZafon_num,
              pikodDarom_num: response.data.pikodDarom_num,
          
              raklar: response.data.raklar,
              lhat: response.data.lhat,
              nativ_hasra: response.data.nativ_hasra,
              robotics: response.data.robotics,
              barack: response.data.barack,
          
              life_support: response.data.life_support,
              bow: response.data.bow,
              windbreaker: response.data.windbreaker,
              hanit: response.data.hanit,
          
              dummy_platforms: response.data.dummy_platforms,
              rear_line_platforms: response.data.rear_line_platforms,
              rock_pos: response.data.rock_pos,
              outpost_defenses: response.data.outpost_defenses,
            });
          }
          else{
            setCheckData("add");
          }
        })
        .catch((error) => {
          console.error(error);
        });
    }, []);
    return (
      <DashboardLayout>
        <DashboardNavbar />
        {/* <DashboardHeader /> */}
        {dashbord()}
        {addFile()}
        {editAlert()}
        <Outlet />
        <Footer />
      </DashboardLayout>
    );
  };
  
  export default mashkTeh;
