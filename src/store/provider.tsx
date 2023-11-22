"use client";
import { Provider } from "react-redux";
import { store } from "./store";
import { persistStore } from "redux-persist";
import { PersistGate } from "redux-persist/integration/react";

export default function CreateProvider(props: CreateProviderType) {
    const { children } = props;
    const persistor = persistStore(store);

    return (
        <Provider store={store}>
            <PersistGate persistor={persistor} loading={"....loading"}>
                {children}
            </PersistGate>
        </Provider>
    );
}