/* eslint-disable no-plusplus */
/* eslint-disable no-underscore-dangle */
/* eslint-disable no-console */
/* eslint-disable no-unused-vars */
/* eslint-disable react/jsx-no-useless-fragment */
/* eslint-disable react/prop-types */
/* eslint-disable react/function-component-definition */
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
import Icon from "@mui/material/Icon";

// Material Dashboard 2 React components
import MDBadge from "components/MDBadge";
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
// import MDAvatar from "components/MDAvatar";
import axios from "axios";
import MDButton from "components/MDButton";
import MDProgress from "components/MDProgress";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

// user and auth import
import { authenticate, isAuthenticated, signin } from "auth/index";

const { user } = isAuthenticated();
// Images
// import LogoAsana from "assets/images/small-logos/logo-asana.svg";
// import logoGithub from "assets/images/small-logos/github.svg";
// import logoAtlassian from "assets/images/small-logos/logo-atlassian.svg";
// import logoSlack from "assets/images/small-logos/logo-slack.svg";
// import logoSpotify from "assets/images/small-logos/logo-spotify.svg";
// import logoInvesion from "assets/images/small-logos/logo-invision.svg";

// export default function data(merhavAmlah, typetakala, sourceHoliya, urgents, statusre, typeclass) {
export default function data(letterReciver, giftReciver, visitWanted, viewType, halalID) {
  // const Project = ({ image, name }) => (
  //   <MDBox display="flex" alignItems="center" lineHeight={1}>
  //     <MDAvatar src={image} name={name} size="sm" variant="rounded" />
  //     <MDTypography display="block" variant="button" fontWeight="medium" ml={1} lineHeight={1}>
  //       {name}
  //     </MDTypography>
  //   </MDBox>
  // );
  const params = useParams();

  const [isError, setIsError] = useState(false);
  const [requestDB, setRequestDB] = useState([]);
  const [originaldata, setOriginaldata] = useState([]);

  const [relationshipsDB, setRelationshipsDB] = useState([]);

  const filteruse = () => {
    const beforfilter = originaldata;
    // console.log(beforfilter);
    let filter1 = [];

    if (letterReciver === "בחר" || letterReciver === undefined) {
      filter1 = beforfilter;
    } else if (letterReciver === "true") {
      filter1 = beforfilter.filter((el) => el.letterReciver === true);
    } else if (letterReciver === "false") {
      filter1 = beforfilter.filter((el) => el.letterReciver === false);
    }

    let filter2 = [];

    if (giftReciver === "בחר" || giftReciver === undefined) {
      filter2 = filter1;
    } else if (giftReciver === "true") {
      filter2 = filter1.filter((el) => el.giftReciver === true);
    } else if (giftReciver === "false") {
      filter2 = filter1.filter((el) => el.giftReciver === false);
    }

    let filter3 = [];

    if (visitWanted === "בחר" || visitWanted === undefined) {
      filter3 = filter2;
    } else if (visitWanted === "true") {
      filter3 = filter2.filter((el) => el.visitWanted === true);
    } else if (visitWanted === "false") {
      filter3 = filter2.filter((el) => el.visitWanted === false);
    }

    // let filter4 = [];

    // if (urgents.urgent === "בחר" || urgents.urgent === undefined) {
    //   filter4 = filter3;
    // } else if (urgents.urgent === "true") {
    //   filter4 = filter3.filter((el) => el.urgent === true);
    // } else if (urgents.urgent === "false") {
    //   filter4 = filter3.filter((el) => el.urgent === false);
    // }

    // let filter5 = [];

    // if (statusre.status === "בחר" || statusre.status === undefined) {
    //   filter5 = filter4;
    // } else if (statusre.status === "5") {
    //   filter5 = filter4.filter((el) => el.status === 5);
    // } else if (statusre.status === "15") {
    //   filter5 = filter4.filter((el) => el.status === 15);
    // } else if (statusre.status === "25") {
    //   filter5 = filter4.filter((el) => el.status === 25);
    // } else if (statusre.status === "50") {
    //   filter5 = filter4.filter((el) => el.status === 50);
    // } else if (statusre.status === "75") {
    //   filter5 = filter4.filter((el) => el.status === 75);
    // } else if (statusre.status === "100") {
    //   filter5 = filter4.filter((el) => el.status === 100);
    // } else if (statusre.status === "888") {
    //   filter5 = filter4.filter((el) => el.status === 888);
    // } else if (statusre.status === "999") {
    //   filter5 = filter4.filter((el) => el.status === 999);
    // }

    // let filter6 = [];

    // if (typeclass.classReport === "בחר" || typeclass.classReport === undefined) {
    //   filter6 = filter5;
    // } else {
    //   filter6 = filter5.filter((el) => el.classReport === typeclass.classReport.id);
    // }

    setRequestDB(filter3);
  };

  useEffect(async () => {
    filteruse();
  }, [letterReciver, giftReciver, visitWanted]);

  useEffect(async () => {
    // console.log(`params.id ${params.id}`);
    let axiosStr = "http://localhost:5000/TapiTableApi/CasualtiesFamily/";
    if (viewType === "All") {
      axiosStr = "http://localhost:5000/TapiTableApi/CasualtiesFamily/";
    } else if (viewType === "SoldiersKeva") {
      axiosStr = `http://localhost:5000/TapiTableApi/CasualtiesFamily/findBySoldiersKeva/${params.id}`;
    } else if (viewType === "Halal") {
      axiosStr = `http://localhost:5000/TapiTableApi/CasualtiesFamily/findByCasualtiesID/${params.id}`;
    }
    // console.log(`axiosStr ${axiosStr}`);
    axios
      .get(axiosStr)
      .then((response) => {
        const sortedProjects = response.data.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
        // console.log(response.data);
        setRequestDB(sortedProjects);
        setOriginaldata(sortedProjects);
      })
      .catch((error) => {
        console.log(error);
        setIsError(true);
      });

    axios
      .get(`http://localhost:5000/TapiTableApi/relationship/`)
      .then((response) => {
        setRelationshipsDB(response.data);
        // console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const getname = (idnum, arr) => {
    for (let i = 0; i < arr.length; i++) {
      if (arr[i]._id === idnum) return arr[i].name;
    }
    return "";
  };

  const options = {
    // weekday: 'long', // or 'short', 'narrow'
    year: "numeric",
    month: "numeric", // or 'short', 'narrow'
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    // second: 'numeric',
    // timeZoneName: 'short', // or 'long'
  };

  const dbRows = requestDB.map((cf, index) => ({
    // project: <Project image={LogoAsana} name="Asana" />,
    updatedDate: new Date(cf.updatedAt).toLocaleDateString(undefined, options).split(", ")[0],

    casualties: cf.casualties,

    name_halal: null,
    personalnumber_halal: null,
    idnum_halal: null,
    rank_halal: null,
    lastname_halal: null,
    pikod_halal: null,
    pikod_kashak_halal: null,
    date_death_halal: null,
    date_death_heb_halal: null,
    what_happend_halal: null,
    Description_death_halal: null,
    cemetery_halal: null,
    plot_halal: null,
    row_halal: null,
    grave_halal: null,

    idNumber: cf.idNumber,

    relationship: getname(cf.relationship, relationshipsDB),

    firstName: cf.firstName,
    lastName: cf.lastName,

    address: cf.address,
    city: cf.city,

    phoneNumber: cf.phoneNumber,
    phoneNumber2: cf.phoneNumber2,

    letterReciver_b: (
      <MDBadge
        badgeContent={cf.letterReciver ? "כן" : "לא"}
        color={cf.letterReciver ? "success" : "error"}
        variant="contained"
        container
      />
    ),
    giftReciver_b: (
      <MDBadge
        badgeContent={cf.giftReciver ? "כן" : "לא"}
        color={cf.giftReciver ? "success" : "error"}
        variant="contained"
        container
      />
    ),
    visitWanted_b: (
      <MDBadge
        badgeContent={cf.visitWanted ? "כן" : "לא"}
        color={cf.visitWanted ? "success" : "error"}
        variant="contained"
        container
      />
    ),

    letterReciver: cf.letterReciver ? "כן" : "לא",
    giftReciver: cf.giftReciver ? "כן" : "לא",
    visitWanted: cf.visitWanted ? "כן" : "לא",

    note: cf.note,

    additionalInfo: (
      <Link to={`/casualtiesFamily/profile/${cf._id}`} key={cf._id}>
        <MDButton variant="gradient" color="mekatnar" circular="true" iconOnly="true" size="medium">
          <Icon>edit</Icon>
        </MDButton>
      </Link>
    ),
  }));
  // console.log(`isError ${isError}`);
  return {
    //* the tables headers
    columns:
      viewType === "Halal"
        ? [
            { Header: "מספר זהות", accessor: "idNumber", align: "center" },
            { Header: "מספר אישי של החלל", accessor: "casualtiesPersonalnumber", align: "center" },
            { Header: "קירבה", accessor: "relationship", align: "center" },
            { Header: "שם פרטי", accessor: "firstName", align: "center" },
            {
              Header: "שם משפחה",
              accessor: "lastName",
              align: "center",
            },
            {
              Header: "כתובת",
              accessor: "address",
              align: "center",
            },
            {
              Header: "עיר",
              accessor: "city",
              align: "center",
            },
            {
              Header: "טלפון",
              accessor: "phoneNumber",
              align: "center",
            },
            {
              Header: "טלפון נוסף",
              accessor: "phoneNumber2",
              align: "center",
            },
            {
              Header: "מקבל מכתב",
              accessor: "letterReciver_b",
              align: "center",
            },
            {
              Header: "זכאי לשי",
              accessor: "giftReciver_b",
              align: "center",
            },
            {
              Header: "מעוניין בביקור",
              accessor: "visitWanted_b",
              align: "center",
            },
            {
              Header: "תאריך עדכון",
              accessor: "updatedDate",
              align: "center",
            },
            {
              Header: "עריכה",
              accessor: "additionalInfo",
              align: "center",
            },
          ]
        : [
            { Header: "מספר זהות", accessor: "idNumber", align: "center" },
            { Header: "מספר אישי של החלל", accessor: "casualtiesPersonalnumber", align: "center" },
            { Header: "קירבה", accessor: "relationship", align: "center" },
            { Header: "שם פרטי", accessor: "firstName", align: "center" },
            {
              Header: "שם משפחה",
              accessor: "lastName",
              align: "center",
            },
            {
              Header: "כתובת",
              accessor: "address",
              align: "center",
            },
            {
              Header: "עיר",
              accessor: "city",
              align: "center",
            },
            {
              Header: "טלפון",
              accessor: "phoneNumber",
              align: "center",
            },
            {
              Header: "טלפון נוסף",
              accessor: "phoneNumber2",
              align: "center",
            },
            {
              Header: "מקבל מכתב",
              accessor: "letterReciver_b",
              align: "center",
            },
            {
              Header: "זכאי לשי",
              accessor: "giftReciver_b",
              align: "center",
            },
            {
              Header: "מעוניין בביקור",
              accessor: "visitWanted_b",
              align: "center",
            },
            {
              Header: "הערות",
              accessor: "note",
              align: "center",
            },
            {
              Header: "תאריך עדכון",
              accessor: "updatedDate",
              align: "center",
            },
          ],

    rows: dbRows,
    dbError: isError,
    setDBerror: setIsError,
  };
}
