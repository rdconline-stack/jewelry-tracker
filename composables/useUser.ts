export const useUser =  () => {
  const users =  useFetch('/api/user');
  const map: any = {};
  if (users?.data?.value){
    users.data.value.forEach(
        u=> {
          map[u.id] = u;
        }
    )
    return map;
  }
  console.log(users);
}
