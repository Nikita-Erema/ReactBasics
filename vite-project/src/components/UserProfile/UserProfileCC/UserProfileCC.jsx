import './UserProfileCC.css'
import React from 'react'

export class UserProfileCC extends React.Component {
    render() {
        const { data } = this.props

        return (
            <div>
                <img src={data.photo}/>
                <div>
                    <h3>{data.name}</h3>
                    <div>{data.status}</div>
                </div>
            </div>
        )
    }
}