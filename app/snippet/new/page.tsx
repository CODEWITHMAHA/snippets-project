import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import React from 'react'

const CreateSnippetPage = () => {
  return (
    <form className=' flex flex-col gap-4  justify-center'>
        <div className='space-y-4' >
            <Label>Title</Label>
            <Input type='text' name='title' id='title'/>
        </div>
        <div className='space-y-4'>
            <Label>Code</Label>
            <Textarea name='title' id='title'/>
        </div>
        <Button type='submit'>New</Button>
    </form>
  )
}

export default CreateSnippetPage