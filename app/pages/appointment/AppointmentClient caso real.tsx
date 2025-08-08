'use client'

import { useState } from 'react'
import { useForm, useFieldArray } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import toast from 'react-hot-toast'
import { Button } from '@/components/ui/button'
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion'
import { UserIcon } from 'lucide-react'

const familyMemberSchema = z.object({
  name: z.string().min(3, 'Nome obrigatório'),
  relationship: z.string().min(2, 'Parentesco obrigatório'),
  phone: z.string().min(9, 'Telefone inválido'),
  email: z.string().email().optional(),
})

const formSchema = z.object({
  date: z.string(),
  time: z.string(),
  subject: z.string().min(3),
  notes: z.string().optional(),
  email: z.string().email(),
  phone: z.string().min(9),

  patient: z.object({
    name: z.string().min(3),
    birthDate: z.string(),
    sex: z.enum(['MASCULINO', 'FEMININO']), // ajustar conforme enum do backend
    address: z.string(),
    medicalRecord: z.string().optional(),
  }),

  familyMembers: z.array(familyMemberSchema).optional(),
})

type FormData = z.infer<typeof formSchema>

export default function AppointmentForm() {
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, reset, control } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      subject: '',
      patient: { sex: 'MASCULINO' },
      familyMembers: [],
    },
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'familyMembers',
  })

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    try {
      // 1. Criar paciente
      const patientRes = await fetch('/api/patients', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data.patient,
          email: data.email,
          phone: data.phone,
        }),
      })
      if (!patientRes.ok) throw new Error('Erro ao criar paciente')
      const patient = await patientRes.json()

      // 2. Criar familiares
      if (data.familyMembers?.length) {
        for (const member of data.familyMembers) {
          const familyRes = await fetch('/api/familymembers', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              ...member,
              patientId: patient.id,
            }),
          })
          if (!familyRes.ok) throw new Error('Erro ao criar familiar')
        }
      }

      // 3. Criar agendamento
      const appointmentRes = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date: data.date,
          time: data.time,
          type: data.subject,
          notes: data.notes,
          patientId: patient.id,
          employeeId: 'ID_DO_FUNCIONARIO', // ajustar dinamicamente
        }),
      })
      if (!appointmentRes.ok) throw new Error('Erro ao criar agendamento')

      toast.success('Consulta agendada com sucesso!')
      reset()
    } catch (err) {
      console.error(err)
      toast.error('Erro ao processar agendamento')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Campos da consulta */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input {...register('date')} type="date" className="input" />
        <input {...register('time')} type="time" className="input" />
        <input {...register('subject')} placeholder="Motivo da consulta" className="input md:col-span-2" />
        <textarea {...register('notes')} placeholder="Observações" className="input md:col-span-2" />
      </div>

      {/* Accordion de Paciente */}
      <Accordion type="single" collapsible>
        <AccordionItem value="patient">
          <AccordionTrigger>
            <div className="flex items-center gap-2">
              <UserIcon className="w-5 h-5 text-blue-800" />
              <span>Dados do Paciente</span>
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input {...register('patient.name')} placeholder="Nome" className="input" />
              <input {...register('patient.birthDate')} type="date" className="input" />
              <select {...register('patient.sex')} className="input">
                <option value="M">Masculino</option>
                <option value="F">Feminino</option>
              </select>
              <input {...register('patient.address')} placeholder="Endereço" className="input" />
              <input {...register('patient.medicalRecord')} placeholder="Histórico Médico" className="input md:col-span-2" />
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Accordion de Familiares */}
        <AccordionItem value="family">
          <AccordionTrigger>
            <div className="flex items-center gap-2">
              <UserIcon className="w-5 h-5 text-blue-800" />
              <span>Familiares</span>
            </div>
          </AccordionTrigger>
          <AccordionContent>
            {fields.map((field, index) => (
              <div key={field.id} className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <input {...register(`familyMembers.${index}.name`)} placeholder="Nome" className="input" />
                <input {...register(`familyMembers.${index}.relationship`)} placeholder="Parentesco" className="input" />
                <input {...register(`familyMembers.${index}.phone`)} placeholder="Telefone" className="input" />
                <input {...register(`familyMembers.${index}.email`)} placeholder="Email (opcional)" className="input" />
                <Button type="button" onClick={() => remove(index)} variant="destructive">
                  Remover
                </Button>
              </div>
            ))}
            <Button type="button" variant="outline" onClick={() => append({ name: '', relationship: '', phone: '' })}>
              Adicionar Familiar
            </Button>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <Button type="submit" disabled={loading}>
        {loading ? 'Salvando...' : 'Agendar Consulta'}
      </Button>
    </form>
  )
}
