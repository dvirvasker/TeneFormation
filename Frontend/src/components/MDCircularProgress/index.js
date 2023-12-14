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
import { forwardRef } from "react";

// prop-types is a library for typechecking of props
import PropTypes from "prop-types";

// Material Dashboard 2 React components
import MDTypography from "components/MDTypography";

// Custom styles for MDProgress
import MDProgressRoot from "components/MDCircularProgress/MDProgressRoot";
import MDBox from "components/MDBox";

const MDProgress = forwardRef(({ variant, color, value, label, ...rest }, ref) => (
  <div
    style={{
      display: "flex",
      flexDirection: "row-reverse",
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "space-around",
      height: "10vh",
    }}
  >
    <MDProgressRoot
      size={100}
      thickness={5}
      color={color}
      // {...rest}
      // ref={ref}
      variant="determinate"
      value={value}
      ownerState={{ color, value, variant }}
    />
    <MDBox
      color="white"
      bgColor={color}
      // variant="gradient"
      borderRadius="lg"
      opacity={1}
      p={1}
    >
      <MDTypography variant="body2" color="light">
        {value}%
      </MDTypography>
    </MDBox>
  </div>
));

// Setting default values for the props of MDProgress
MDProgress.defaultProps = {
  variant: "contained",
  color: "mekatnar",
  value: 0,
  label: false,
};

// Typechecking props for the MDProgress
MDProgress.propTypes = {
  variant: PropTypes.oneOf(["contained", "gradient"]),
  color: PropTypes.oneOf([
    "primary",
    "secondary",
    "mekatnar",
    "success",
    "warning",
    "error",
    "light",
    "dark",
  ]),
  value: PropTypes.number,
  label: PropTypes.bool,
};

export default MDProgress;
