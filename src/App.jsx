import { useEffect, useState, useCallback, useMemo } from 'react'
import './App.css'
import NavBar from './Component/nav'
import Body1 from './Component/body1'
import Posts from './Component/Posts'
import Circles from './Component/DownBody'
import Footer from './Component/Footer'
import properties from "./assets/properties.json"
import 'bootstrap/dist/css/bootstrap.min.css';
import Form1 from './Component/Forms/Form1'
import Form2 from './Component/Forms/form2'
import Form3 from './Component/Forms/Form3'

function App() {
 
  const [propertyList , setPropertyList] = useState(properties);
  const [filterType, setFilterType] = useState("");
  const [selectedPage, setSelectedPage] = useState(1);

  const propertiesPerPage = 9;

  useEffect(()=>{
    if(filterType && filterType!==""){
      const filteredProperties = properties.filter((property)=> property.type === filterType)
      setPropertyList(filteredProperties);
    }
    else {
      setPropertyList(properties);
    }
  },[properties, filterType]);

  const resetFilterType = useCallback(()=>{
    setFilterType("");
  },[setFilterType])

  const propertiesOnPage = useMemo(()=>{
    const startIndex = (selectedPage - 1) * propertiesPerPage;
    const endIndex = Math.min(selectedPage * propertiesPerPage, propertyList.length);
    return propertyList.slice(startIndex,endIndex);
  },[propertyList, propertiesPerPage, selectedPage])

  const numberOfPages = useMemo(()=>{
    return Math.ceil(propertyList.length/9);
  },[propertyList])

  return (
    <>
      <NavBar/>
      <Body1 totalItems={propertyList.length} 
        filterType={filterType} 
        setFilterType={setFilterType}
        resetFilterType={resetFilterType}
      />
      <Posts properties={propertiesOnPage}/>
      <Circles numberOfPages={numberOfPages} setSelectedPage={setSelectedPage}/>
      <Footer></Footer>
      <Form1></Form1>
      <Form2></Form2>
      <Form3></Form3>
    </>
  )
}

export default App
