export function RestractArea({alowed , children}) {
    return (
        <>
            { alowed  ? children  : <p>Доступ запрещен</p>  }
        </>
    )
}