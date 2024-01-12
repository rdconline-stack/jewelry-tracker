import {User} from "~/utils/util";

export default defineEventHandler((event) =>  {

  const users: User[] = [
    {
      id: 1,
      firstname: 'Chhorn',
      lastname: 'Sarun',
      role: 'Assembly',
      avatar_url: ''
    },
    {
      id: 2,
      firstname: 'Lim',
      lastname: 'Chhunly',
      role: 'Assembly',
      avatar_url: 'https://uge6gadyak.execute-api.ap-southeast-1.amazonaws.com/c2/img/?path=test/jw1694230369921.jpg&width=&height=&quot;'
    },
    {
      id:3,
      firstname: 'Bong',
      lastname: 'Rin',
      role: 'DM',
      avatar_url: 'https://uge6gadyak.execute-api.ap-southeast-1.amazonaws.com/c2/img/?path=test/jw1694243587845.jpg&width=&height=&quot;'
    }
  ]
  return users;
})
