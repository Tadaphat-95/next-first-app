export default async function Page({params}:{params:{stdid:string}})  {
    // destructure ค่า parmeter ออกมา
    const {stdid} = await params

    return (
        <div>
            <h2>ID: {stdid}</h2>
            <hr />
            <h4>Welcome to SAU</h4>
        </div>
    );
}