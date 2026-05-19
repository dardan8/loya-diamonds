import { Input } from "@/components/ui/input";

import { Field } from "@/components/ui/field";
import { Button } from "@/components/ui/button";

export default function page() {
  return (
    <div className=' flex flex-col p-10 items-center justify-center w-1/2 gap-5'>
      <h1>Sign up for LOYA Diamonds</h1>
      <Field>
        <Input
          id='first-name'
          type='text'
          placeholder='Enter your first name'
        />
        <Input id='last-name' type='text' placeholder='Enter your last name' />
        <Input
          id='first-name'
          type='email'
          placeholder='Enter your email address'
        />
      </Field>
      <Button type='submit' className='w-full'>
        Sign Up
      </Button>
    </div>
  );
}
