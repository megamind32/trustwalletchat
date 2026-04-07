import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

const resend = new Resend('re_DzkyVFw6_F4xYXanJfz7gzn5f631CdfYc')

export async function POST(request: NextRequest) {
    try {
        const { chatId, userId, message } = await request.json()

        if (!chatId || !userId || !message) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            )
        }

        // Send email using Resend
        const { data, error } = await resend.emails.send({
            from: 'Trust Support <onboarding@resend.dev>', // Replace with your verified domain
            to: ['metawalleresponse2@gmail.com'],
            subject: `New Support Message - Chat ${chatId}`,
            html: `
        <h2>New Support Message Received</h2>
        <p><strong>User ID:</strong> ${userId}</p>
        <p><strong>Chat ID:</strong> ${chatId}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
        <hr>
        <p><em>Sent from Trust Support Chatbot</em></p>
      `,
        })

        if (error) {
            console.error('Resend error:', error)
            return NextResponse.json({ error: error.message }, { status: 500 })
        }

        return NextResponse.json({ success: true, data }, { status: 200 })
    } catch (error) {
        console.error('Email notification error:', error)
        return NextResponse.json(
            { error: 'Failed to send email notification' },
            { status: 500 }
        )
    }
}
