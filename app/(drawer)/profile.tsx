import { Container } from '~/components/Container'
import { Link } from 'expo-router'
import { Typography } from '~/components/Typography'

export default function Home() {
  return (
    <>
      <Container>
        <Link href="/sign-in">
          <Typography>Sign In</Typography>
        </Link>
      </Container>
    </>
  )
}
