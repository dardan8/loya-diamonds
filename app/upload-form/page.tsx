import React from "react";
import { Input } from "@/components/ui/input";

import { Field } from "@/components/ui/field";
import { Button } from "@/components/ui/button";

import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

export default function page() {
  return (
    <div className='flex flex-col items-center justify-center gap-4 p-5 w-full bg-[#f7f2ea]'>
      <h1 className='scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance'>
        Hi 👋 username
      </h1>
      <h1>Welcome to the upload form, please fill in the items below</h1>
      <div className='w-1/2  flex flex-col items-start justify-center gap-5'>
        <Field>
          <Input
            id='input-field-username'
            type='text'
            placeholder='Enter your loved ones name'
            className='bg-white'
          />
        </Field>
        <Field>
          <Empty className='border border-dashed bg-white'>
            <EmptyHeader>
              <EmptyMedia variant='icon'>📸</EmptyMedia>
              <EmptyTitle>Please upload 6 images</EmptyTitle>
              <EmptyDescription>
                Upload 6 image files to add to your memory.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Input type='file' multiple />

              <Button variant='outline' size='sm'>
                Upload Images
              </Button>
            </EmptyContent>
          </Empty>
        </Field>

        <Field>
          <Empty className='border border-dashed bg-white'>
            <EmptyHeader>
              <EmptyMedia variant='icon'>📹</EmptyMedia>
              <EmptyTitle>Please upload 2 videos</EmptyTitle>
              <EmptyDescription>
                Upload 2 video files to add to your memory.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button variant='outline' size='sm'>
                Upload Videos
              </Button>
            </EmptyContent>
          </Empty>
        </Field>
        <Button type='submit' className='w-full'>
          Create your memory
        </Button>
      </div>
    </div>
  );
}
