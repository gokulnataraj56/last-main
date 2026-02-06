const Sidebar = () => {
  return (
    <aside className="sidebar">
      <h2>ClinicCare Pro</h2>

      <nav>
        <ul>
          <li className="active">Dashboard</li>
          {/* upcoming */}
          <li>Patient Management</li>
          <li>Pharmacy Inventory</li>
          <li>Billing & Invoicing</li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
