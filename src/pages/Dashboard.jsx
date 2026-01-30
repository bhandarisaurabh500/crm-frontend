import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/api";
import Layout from "../components/Layout";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalCustomers: 0,
    todayAppointments: 0,
    systemStatus: "ACTIVE",
    loading: true
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const customerRes = await API.get("/api/customers");
        const leadRes = await API.get("/api/leads");

        const customers = customerRes.data || [];
        const leads = leadRes.data || [];

        const today = new Date().toISOString().split("T")[0];

        const todayAppointments = leads.filter(
          l => l.appointmentDate === today
        ).length;

        setStats({
          totalCustomers: customers.length,
          todayAppointments,
          systemStatus: "ACTIVE",
          loading: false
        });

      } catch (err) {
        console.error(err);
        setStats({
          totalCustomers: 0,
          todayAppointments: 0,
          systemStatus: "INACTIVE",
          loading: false
        });
      }
    };

    fetchStats();
  }, []);

  return (
    <Layout>
      <div className="dashboard-container">

        {/* HEADER */}
        <div className="page-header">
          <h1 className="page-title">
            <i className="bi bi-speedometer2 me-2"></i>
            Dashboard
          </h1>
          <p className="page-subtitle">
            Welcome to your CRM management system
          </p>
        </div>

        {/* STATS */}
        <div className="row g-4 mb-4">

          <div className="col-md-4">
            <div className="stat-card stat-card-primary">
              <div className="stat-card-icon">
                <i className="bi bi-people"></i>
              </div>
              <div className="stat-card-content">
                <h3 className="stat-card-value">
                  {stats.loading ? (
                    <span className="spinner-border spinner-border-sm"></span>
                  ) : (
                    stats.totalCustomers
                  )}
                </h3>
                <p className="stat-card-label">Total Customers</p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="stat-card stat-card-success">
              <div className="stat-card-icon">
                <i className="bi bi-check-circle"></i>
              </div>
              <div className="stat-card-content">
                <h3 className="stat-card-value text-success">
                  {stats.systemStatus}
                </h3>
                <p className="stat-card-label">System Status</p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="stat-card stat-card-info">
              <div className="stat-card-icon">
                <i className="bi bi-calendar-event"></i>
              </div>
              <div className="stat-card-content">
                <h3 className="stat-card-value">
                  {stats.loading ? (
                    <span className="spinner-border spinner-border-sm"></span>
                  ) : (
                    stats.todayAppointments
                  )}
                </h3>
                <p className="stat-card-label">Today’s Appointments</p>
              </div>
            </div>
          </div>

        </div>

        {/* ACTION CARDS */}
        <div className="row g-4">

          <div className="col-md-6">
            <div className="action-card">
              <div className="action-card-header text-center">
                <i className="bi bi-person-plus action-card-icon"></i>
                <h3 className="action-card-title">Add New Customer</h3>
              </div>
              <p className="action-card-description text-center">
                Register a new customer and schedule appointments.
              </p>
              <Link to="/add" className="btn btn-primary btn-lg w-100">
                Add Customer
              </Link>
            </div>
          </div>

          <div className="col-md-6">
            <div className="action-card">
              <div className="action-card-header text-center">
                <i className="bi bi-list-ul action-card-icon"></i>
                <h3 className="action-card-title">View All Customers</h3>
              </div>
              <p className="action-card-description text-center">
                Manage customers and appointment history.
              </p>
              <Link to="/list" className="btn btn-success btn-lg w-100">
                View Customers
              </Link>
            </div>
          </div>

        </div>

      </div>
    </Layout>
  );
}
