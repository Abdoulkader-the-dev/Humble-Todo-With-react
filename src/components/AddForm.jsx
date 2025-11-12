export function AddForm({onSubmit,inputRef}){

    return<div className='d-flex flex-row'>
        <input type="text" className='input m-3 input-info' ref={inputRef} />
        <button type='submit' className='btn' onClick={onSubmit} >Add</button>
      </div>
}