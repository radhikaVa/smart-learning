
import EmptyState from '../../common/EmptyState'

const NotesList = ({notes}) => {
  return (
    <>
    {
        notes.length===0 ?(
            <div>
               <EmptyState
 title="No Notes Found"
 description="Create your first note"
 buttonText="Create Note"
 href="/dashboard/create"
/>
            </div>
        ):(
            <>
            </>
        )
    }
    </>
  )
}

export default NotesList