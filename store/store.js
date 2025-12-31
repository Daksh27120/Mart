import { configureStore } from "@reduxjs/toolkit";
import orderRed from "./ordercounter";
export const store=configureStore(
    {reducer:{
        order:orderRed
    }}
)