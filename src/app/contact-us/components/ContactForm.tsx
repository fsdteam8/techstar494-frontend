'use client'

import { toast } from 'sonner'
import { useMutation } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Button } from '@/components/ui/button'
import { Mail, Phone, MapPin } from 'lucide-react'
import Image from 'next/image'
// import Link from 'next/link'

const contactSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  address: z.string().min(1, 'Address is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'A valid phone number is required'),
  subject: z.string().min(1, 'Please select a subject'),
  message: z.string().min(5, 'Message must be at least 5 characters'),
})

type ContactFormValues = z.infer<typeof contactSchema>

export default function ContactForm() {
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      address: '',
      email: '',
      phone: '',
      subject: 'General Inquiry',
      message: '',
    },
  })

  const mutation = useMutation({
    mutationFn: async (data: ContactFormValues) => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/contract/send-message`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        }
      )
      console.log('Response:', res)
      if (!res.ok) throw new Error('Failed to send message')
      return res.json()
    },
    onSuccess: () => {
      form.reset()
      toast.success('Message sent successfully! ', {
        description: 'We will get back to you shortly.',
      })
    },
    onError: (error) => {
      toast.error('Failed to send message', {
        description: error.message,
      })
    },
  })

  const onSubmit = (values: ContactFormValues) => {
    console.log('Form submitted:', values)

    mutation.mutate(values)
  }

  return (
    <div className="flex flex-col lg:flex-row gap-8 p-8 bg-[#F0EDF9] rounded-xl">
      {/* Left Contact Info */}
      <div className="relative bg-[#6B46C1] text-white p-8 rounded-xl lg:w-1/3 flex flex-col space-y-5 overflow-hidden">
        <div className="flex items-center relative z-10">
          <div>
            <h3 className="text-lg md:text-2xl lg:text-[32px] font-bold mb-2">
              Contact Information
            </h3>
            <p className="text-sm opacity-80 mb-6">
              Say something to start a live chat!
            </p>
          </div>
          <Image
            src="/telephone.png"
            alt="Telephone Illustration"
            width={300}
            height={300}
            className="object-contain opacity-20 absolute right-[-10px] top-0 pointer-events-none"
            priority
          />
        </div>

        {/* Contact Details */}
        <div className="space-y-10 text-sm relative z-10">
          <p className="flex items-center gap-5">
            <Phone size={20} /> +1012 3456 789
          </p>
          <p className="flex items-center gap-5">
            <Mail size={20} /> demo@gmail.com
          </p>
          <p className="flex items-center gap-5">
            <MapPin size={20} /> 132 Dartmouth Street Boston, Massachusetts
            02156 United States
          </p>
        </div>

        {/* Social Icons */}
        {/* <div className="relative z-10 flex gap-4 mt-4">
          <Link
            href="#"
            className="p-2 rounded-full bg-black cursor-pointer hover:bg-white hover:text-black transition-colors"
          >
            <Twitter size={18} />
          </Link>
          <Link
            href="#"
            className="p-2 rounded-full bg-black cursor-pointer hover:bg-white hover:text-black transition-colors"
          >
            <Instagram size={18} />
          </Link>
          <div className="p-2 rounded-full bg-black cursor-pointer hover:bg-white hover:text-black transition-colors">
            <Github size={18} />
          </div>
        </div> */}
      </div>

      {/* Right Contact Form */}
      <div className="lg:w-2/3 bg-transparent p-8 text-[#6B46C1]">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* First Name */}
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-bold text-base">Name</FormLabel>
                    <FormControl>
                      <Input
                        spellCheck="false"
                        className="bg-transparent border-0 border-b-2 border-[#6B46C1] focus:border-b-2 focus:border-[#6B46C1] rounded-none px-0 placeholder:font-roboto placeholder:font-medium placeholder:text-[14px] placeholder:leading-[120%] placeholder:text-[#6B46C1]"
                        placeholder="John Doe"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Last Name */}
              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-bold text-base">
                      Address
                    </FormLabel>
                    <FormControl>
                      <Input
                        spellCheck="false"
                        className="bg-transparent border-0 border-b-2 border-[#6B46C1] focus:border-b-2 focus:border-[#6B46C1] rounded-none px-0 placeholder:font-roboto placeholder:font-medium placeholder:text-[14px] placeholder:leading-[120%] placeholder:text-[#6B46C1]"
                        placeholder="123 Main St"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Email */}
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-bold text-base">Email</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        spellCheck="false"
                        className="bg-transparent border-0 border-b-2 border-[#6B46C1] focus:border-b-2 focus:border-[#6B46C1] rounded-none px-0 placeholder:font-roboto placeholder:font-medium placeholder:text-[14px] placeholder:leading-[120%] placeholder:text-[#6B46C1]"
                        placeholder="example@mail.com"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Phone */}
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-bold text-base">
                      Phone Number
                    </FormLabel>
                    <FormControl>
                      <Input
                        className="bg-transparent border-0 border-b-2 border-[#6B46C1] focus:border-b-2 focus:border-[#6B46C1] rounded-none px-0 placeholder:font-roboto placeholder:font-medium placeholder:text-[14px] placeholder:leading-[120%] placeholder:text-[#6B46C1] "
                        placeholder="+1012 3456 789"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Subject */}
            <FormField
              control={form.control}
              name="subject"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-bold text-base">
                    Select Subject
                  </FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex flex-col sm:flex-row sm:gap-6 gap-3"
                    >
                      {['General Inquiry', 'Another Inquiry', 'Other'].map(
                        (subj) => (
                          <label
                            key={subj}
                            className="flex items-center gap-2 cursor-pointer"
                          >
                            <RadioGroupItem value={subj} />
                            <span className="text-sm">{subj}</span>
                          </label>
                        )
                      )}
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Message */}
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-bold text-base">Message</FormLabel>
                  <FormControl>
                    <Textarea
                      className="bg-transparent border-0 border-b-2 border-[#6B46C1] focus:border-b-2 focus:border-[#6B46C1] rounded-none px-0 placeholder:font-roboto placeholder:font-medium placeholder:text-[14px] placeholder:leading-[120%] placeholder:text-[#6B46C1]"
                      placeholder="Write your message..."
                      rows={1}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Submit */}
            <div className="flex justify-center md:justify-end">
              <Button type="submit">
                {mutation.isPending ? 'Sending...' : 'Send Message'}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  )
}
