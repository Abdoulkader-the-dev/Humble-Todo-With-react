export function Task ({id,title,completed,onChecked,onChange, onDelete }) {

  let bg = 'none'

    return <tr className={completed == true ? 'bg-green-500' :  'bg-orange-400'}>
      <td><input type='checkbox' checked={completed} onChange={onChecked} className="border-0 checkbox checkbox-success border-1" /></td>
      <td>{id}</td>
      <td><input type="text" value={title} onChange={onChange} className="w-full"/></td>
      <td>{completed.toString()}</td>
      <td><button type="button" className="btn btn-warning"  onClick={onDelete}>delete</button></td>
        </tr>
}