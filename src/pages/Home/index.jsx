import { Title, Container, Form, ContainerInput, Input, InputLabel } from './styles'
import { useRef } from 'react'
import api from '../../services/api'
import Button from '../../components/Button'
import TopBackground from '../../components/Button/TopBackground'
import { useNavigate } from 'react-router'

function Home() {

  const navigate = useNavigate()

  const inputName = useRef()
  const inputAge = useRef()
  const inputEmail = useRef()

  async function registerNewUser() {
    const data = await api.post('/usuarios', {
      email: inputEmail.current.value,
      age: parseInt(inputAge.current.value),
      name: inputName.current.value

      
    })

    navigate('/lista-de-usuarios')
  }

  return (

    <Container>

      <TopBackground />

      <Form >
        <Title> Cadastrar Usuário </Title>

        <ContainerInput>

          <div>
            <InputLabel>
              Nome <span> *</span>
            </InputLabel>

            <Input type='text' placeholder='Nome do usuário' ref={inputName} />
          </div>

          <div>
            <InputLabel>
              Idade <span> *</span>
            </InputLabel>

            <Input type='number' placeholder='Idade do usuário' ref={inputAge} />
          </div>


        </ContainerInput>

        <div style={{ width: '100%' }}>
          <InputLabel>
            E-mail <span> *</span>
          </InputLabel>

          <Input type='email' placeholder='E-mail do usuário' ref={inputEmail} />
        </div>




        <Button type='button' onClick={registerNewUser} theme='primary'>Cadastrar Usuário</Button>
      </Form>

      <Button type='button' onClick={() => navigate('/lista-de-usuarios')}>Ver Lista de Usuários </Button>

    </Container>

  )
}

export default Home
