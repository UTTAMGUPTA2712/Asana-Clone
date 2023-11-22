"use client";
import { Provider } from "react-redux";
import { store } from "./store";

export default function CreateProvider(props:CreateProviderType){
    const {children}=props;
    return <Provider store={store}>{children}</Provider>;

}