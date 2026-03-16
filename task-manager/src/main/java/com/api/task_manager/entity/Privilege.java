package com.api.task_manager.entity;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import lombok.*;

import java.util.Set;

@NoArgsConstructor
@AllArgsConstructor
@Entity @Getter @Setter @Builder
@Table(name = "privileges")
@SequenceGenerator(name = "privileges_id_seq", sequenceName = "privileges_id_seq", allocationSize = 1)
public class Privilege {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "privileges_id_seq")
    private Integer id;
    private String name;
    @ManyToMany(mappedBy = "privileges", fetch = FetchType.LAZY)
    @JsonBackReference
    private Set<Role> roles;
}
