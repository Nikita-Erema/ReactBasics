import './userprofile.css'

export function UserProfile({ data }) {

    return (
            <div>
                <img src={data.photo}/>
                <div>
                    <h3>{data.name}</h3>
                    <div>{data.status}</div>
                    { data.isVariable && (<p>Есть навыки работы c Back-End</p>)}
                </div>
            </div>
    )
}