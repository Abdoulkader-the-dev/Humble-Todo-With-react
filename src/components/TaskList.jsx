export function TaskList({children}){

    return <div className="overflow-x-auto rounded-box border border-2 border-black "> 
      <table className='table text-xl'>
        <thead>
          <tr>
            <td>Check</td>
            <td>Id</td>
            <td>Task</td>
            <td>Completed</td>
            <td></td>
          </tr>
        </thead>
        <tbody>
          {children}
        </tbody>
      </table>
    </div>
}