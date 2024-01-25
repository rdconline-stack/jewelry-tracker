import {User} from "~/utils/base";

export default defineEventHandler((event) =>  {

  const users: User[] = [
    {
      id: 1,
      firstName: 'Chhorn',
      lastName: 'Sarun',
      role: 'Assembly',
      avatarUrl: ''
    },
    {
      id: 2,
      firstName: 'Lim',
      lastName: 'Chhunly',
      role: 'Assembly',
      avatarUrl: 'https://uge6gadyak.execute-api.ap-southeast-1.amazonaws.com/c2/img/?path=test/jw1694230369921.jpg&width=&height=&quot;'
    },
    {
      id:3,
      firstName: 'Bong',
      lastName: 'Rin',
      role: 'DM',
      avatarUrl: 'https://uge6gadyak.execute-api.ap-southeast-1.amazonaws.com/c2/img/?path=test/jw1694243587845.jpg&width=&height=&quot;'
    },
    {
      id:4,
      firstName: 'Bong',
      lastName: 'Mary',
      role: 'Officer',
      avatarUrl: 'https://uge6gadyak.execute-api.ap-southeast-1.amazonaws.com/c2/img/?path=test/jw1694243587845.jpg&width=&height=&quot;'
    },
  ]
  return users;
})
