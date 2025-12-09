export function ShoppingList({  list    }) {
    return (
        <ul>
            {list.map( product => (<li key={product}>{product}</li>) )}
        </ul>
    )
}