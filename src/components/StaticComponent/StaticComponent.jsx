


const StaticComponent = () => {

    const items = ["Man","Ban","Cer"];

    return (
        <ul>
            {
                items.map((item, index) =>(
                    <li key={index}>{item}</li>
                ))
            }
        </ul>

    )

}

export default StaticComponent;