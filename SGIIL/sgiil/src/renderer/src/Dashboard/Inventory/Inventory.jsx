import React, { useEffect, useState } from "react";
import Title from "../Components/Title/Title";
import SelectionBar from "./Components/SelectionBar/SelectionBar";
import ReactivesTable from "./Components/Tables/ReactivesTable";
import ToolsTable from "./Components/Tables/ToolsTable";
import GlasswareTable from "./Components/Tables/GlasswareTable";
import FurnitureTable from "./Components/Tables/FurnitureTable";
import MachineryTable from "./Components/Tables/MachineryTable";

import './style.css';
import ReactiveForm from "./Components/Forms/ReactiveForm";
import Modal from "./Components/Modal/Modal";
import ToolsForm from "./Components/Forms/ToolsForm";
import GlasswareForm from "./Components/Forms/GlasswareForm";
import FurnitureForm from "./Components/Forms/FurnitureForm";
import MachineryForm from "./Components/Forms/MachineryForm"
import SearchBar from "./Components/SearchBar/SearchBar";

const Inventory = () => {
  const [activeSection, setActiveSection] = useState('Reactivos');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [refresh, setRefresh] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setRefresh(prev => !prev);
  };


  const renderTable = () => {
    switch (activeSection) {
      case 'Reactivos':
        return <ReactivesTable refresh={refresh} searchQuery={searchQuery} />;
      case 'Accesorios':
        return <ToolsTable refresh={refresh} searchQuery={searchQuery} />;
      case 'Cristalería':
        return <GlasswareTable refresh={refresh} searchQuery={searchQuery} />;
      case 'Muebles':
        return <FurnitureTable refresh={refresh} searchQuery={searchQuery} />
      case 'Maquinaria':
        return <MachineryTable refresh={refresh} searchQuery={searchQuery} />
      default:
        return null;
    }
  };

  const renderForm = () => {
    switch (activeSection) {
      case 'Reactivos':
        return <ReactiveForm />;
      case 'Accesorios':
        return <ToolsForm />;
      case 'Cristalería':
        return <GlasswareForm />;
      case 'Muebles':
        return <FurnitureForm />;
      case 'Maquinaria':
        return <MachineryForm />;
      default:
        return null;
    }
  };

  return (
    <div className="sub-menu-container">
      <Title text="Inventario" />
      <div className="inventory-content">

        <SearchBar setSearchQuery={setSearchQuery} activeSection={activeSection} />

        <SelectionBar
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          handleOpenModal={handleOpenModal} />
        {renderTable()}

        <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
          {renderForm()}
        </Modal>
      </div>
    </div>
  );
};

export default Inventory;
