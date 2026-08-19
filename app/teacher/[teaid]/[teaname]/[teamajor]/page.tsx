export default async function Page({params}:{params:{teaid:string,teaname:string,teamajor:string}}) {
    const { teaid, teaname, teamajor} = await params
    return (
        <div>
            <h2>Teach ID {teaid}:</h2>
            <h2>Teach Name {teaname}</h2>
            <h2>Teach Major {teamajor}</h2>
            <hr />
            <h4>Welcome to SAU</h4>
        </div>
    );
}