type State = | {
    status: "loading",
} | {
    status: "success",
    data: {
        id: string,
    }
} | {
    status: "error";
    error: string;
}

const errorState: State = {
    status: "error",
    error: ' errorEtch'
}
const successState: State = {
    status: "success", data: {
        id: 's'
    }
}
const loadingState: State = {
    status: "loading",
}