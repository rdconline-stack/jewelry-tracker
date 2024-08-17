export default defineComponent({
    props: {
        message: String
    },
    render: (props: any) => {
        return (
            <div>Message: {props.message}</div>
        )
    }
})