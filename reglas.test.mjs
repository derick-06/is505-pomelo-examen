import {test} from 'node:test'
import assert from 'node:assert/strict'
import {minutosDelProyecto, porcentajeUsado} from './reglas.js'
import {validate, example} from './server/domain.mjs'

test('El porcentaje de horas usadas se calcula sobre el presupuesto del proyecto', () => {
  assert.equal(porcentajeUsado(0, 10), 0)
  assert.equal(porcentajeUsado(90, 10), 15)
  assert.equal(porcentajeUsado(600, 10), 100)
  assert.equal(porcentajeUsado(660, 10), 110)
})

test('Registrar una sesión aumenta el porcentaje de horas usadas del proyecto', () => {
  const sesiones = [...example.sessions]
  const proyecto = example.projects[0]
  const antes = porcentajeUsado(minutosDelProyecto(sesiones, proyecto.id), proyecto.budget)
  sesiones.push({id:'s2', projectId:proyecto.id, minutes:60, note:'Pruebas', date:'2026-12-18'})
  const despues = porcentajeUsado(minutosDelProyecto(sesiones, proyecto.id), proyecto.budget)
  assert.equal(antes, 5)
  assert.equal(despues, 15)
})

test('Una sesión debe pertenecer a un proyecto existente', () => {
  assert.equal(validate(example), undefined)
  const huerfana = {...example, sessions:[{...example.sessions[0], projectId:'no-existe'}]}
  assert.match(validate(huerfana), /proyecto/)
})
