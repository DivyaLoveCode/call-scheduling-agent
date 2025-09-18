/*app/api/register/router.js*/
import { prisma } from '@lib/prisma'
import bcrypt from 'bcryptjs'

export async function POST(request) {
  const { username, email, password, confirmPassword } = await request.json()

  // Basic validation
  if (!username || !email || !password || !confirmPassword) {
    return Response.json({ message: 'All fields are required' }, { status: 400 })
  }

  if (password !== confirmPassword) {
    return Response.json({ message: 'Passwords do not match' }, { status: 400 })
  }

  try {
    // Check if user already exists
    const existing = await prisma.user.findFirst({
      where: {
        OR: [{ email }, { username }]
      }
    })

    if (existing) {
      return Response.json({ message: 'User already exists' }, { status: 400 })
    }
    // ✅ HASH the password before saving
    const hashedPassword = await bcrypt.hash(password, 10) // 10 = salt rounds
    // Save user to database
    await prisma.user.create({
      data: {
        username,
        email,
        password:hashedPassword,// later we will hash this for security
         role: 'user'
      }
    })

    return Response.json({ message: 'Registered successfully!' }, { status: 201 })
  } catch (error) {
    console.error('Registration error:', error)
    return Response.json({ message: 'Server error' }, { status: 500 })
  }
}
