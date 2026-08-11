function* river() {
  while (true)
    yield Symbol()
}

const stream = river()

stream.next().value === stream.next().value


const eddy = new Set()

{
  const foam = Symbol()

  eddy.add(foam)
  Promise.resolve().then(() => eddy.delete(foam))
}

eddy.size === 1
await Promise.resolve()
eddy.size === 0


function house() {
  return {
    roof: true,
    gate: true,
    pillars: true
  }
}

let capital = new Set(
  Array.from({ length: 3 }, house)
)

for (const home of [...capital].slice(0, 2))
  capital.delete(home)

capital.size === 1

for (const home of capital) {
  delete home.roof
  delete home.gate
}

[...capital].every(
  home =>
    home.roof === undefined &&
    home.gate === undefined &&
    home.pillars === true
)


const oldCapital = capital

capital = new Set()

capital === oldCapital

oldCapital.clear()
capital = oldCapital

capital.size === 0


const grain = 0
let treasure = 1

while (!grain && treasure)
  treasure--

treasure === 0


42_300


const ground = {}
const shelter = Object.create(ground)

ground.isPrototypeOf(shelter)

Object.setPrototypeOf(shelter, null)

ground.isPrototypeOf(shelter)


let home = 1

home /= 10
home /= 101

home < 1 / 1000


const 尺 = 1
const 丈 = 10 * 尺

const hut = {
  width: 丈,
  depth: 丈,
  height: 7 * 尺,
  foundation: null
}

hut.width === hut.depth
hut.height < hut.width
hut.foundation === null


function hands() {}
function feet() {}

const servant = hands
const vehicle = feet

servant === hands
vehicle === feet


const mind = {}
const threeWorlds = mind

threeWorlds === mind


class Fish {
  #mind

  static knows(being) {
    return #mind in being
  }
}

class Bird {
  #mind

  static knows(being) {
    return #mind in being
  }
}

Fish.knows(new Fish())
Bird.knows(new Bird())

Fish.knows(new Bird())
Bird.knows(new Fish())


const quiet = Object.freeze({})

Object.isFrozen(quiet)

const me = {
  world: threeWorlds,
  hut,
  quiet
}

me.world = null

const attachments = new Set(
  Object.values(me).filter(value => value !== null)
)

me.world === null
attachments.size === 0


await Promise.withResolvers().promise
