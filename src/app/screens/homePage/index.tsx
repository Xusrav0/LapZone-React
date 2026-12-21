import React, { useEffect } from "react";
import Statistics from "./Statistics";
import PopularLaptops from "./PopularLaptops";
import NewArrivals from "./NewArrivals";
import Advertisement from "./Advertisement";
import ActiveUsers from "./ActiveUsers";
import Events from "./Events";
import { useDispatch } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import { setNewLaptops, setPopularLaptops, setTopUsers } from "./slice";
import { Product } from "../../../lib/types/product";
import ProductService from "../../services/ProductService";
import MemberService from "../../services/MemberService";
import { Member } from "../../../lib/types/member";
import "../../../css/home.css";

/** REDUX SLICE & SELECTOR **/
const actionDispatch = (dispatch: Dispatch) => ({
  setPopularLaptops: (data: Product[]) => dispatch(setPopularLaptops(data)),
  setNewLaptops: (data: Product[]) => dispatch(setNewLaptops(data)),
  setTopUsers: (data: Member[]) => dispatch(setTopUsers(data)),
});

export default function HomePage() {
  const { setPopularLaptops, setNewLaptops, setTopUsers } =
    actionDispatch(useDispatch());

  console.log(process.env.REACT_APP_API_URL);
  //Select: Store => DATA
  useEffect(() => {
    // Backend Server data fetch => DATA
    const product = new ProductService();
    product
      .getProducts({
        page: 1,
        limit: 4,
        order: "productViews",
      })
      .then((data) => {
        console.log("Data passed here: data");
        setPopularLaptops(data);
      })
      .catch((err) => console.log(err));

    product
      .getProducts({
        page: 1,
        limit: 4,
        order: "createdAt",
      })
      .then((data) => {
        console.log("Data passed here: data");
        setNewLaptops(data);
      })
      .catch((err) => console.log(err));

    const member = new MemberService();
    member
      .getTopUsers()
      .then((data) => setTopUsers(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="homepage">
      <Statistics />
      <PopularLaptops />
      <NewArrivals />
      <Advertisement />
      <ActiveUsers />
      <Events />
    </div>
  );
}
