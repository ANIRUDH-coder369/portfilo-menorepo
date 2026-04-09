export type ABOUT = {
    id: number,
    bio: string,
    education: string,
    dateofBirth: string,
    location: string,
    email: string,
    phone: string,
    language: string

}
export type ADMIN_LOGIN_REQUEST = {
    email: string,
    password: string
}
export type ADMIN_LOGIN_RESPONSE = {
    result?:
    {
        id: number,
        name: string,
        email: string,
        mobile: string

    }

    MESSAGE: string,
}

export type ADMIN_LOGOUT_REQUEST = void
export type ADMIN_LOGOUT_RESPONSE = { MESSAGE: string }



export type ABOUT_CREATE_REQUEST = {
    id: number
    bio: string
    education: string
    dateofBirth: string
    location: string
    email: string
    phone: string
    language: string
}


export type ABOUT_CREATE_RESPONSE = { MESSAGE: string }

export type ABOUT_GET_RESPONSE = {
    MESSAGE: string,
    result?: ABOUT[]

}




export type ABOUT_UPDATE_REQUEST = {
    bio: string,
    education: string,
    dateofBirth: string,
    location: string,
    email: string,
    phone: string,
    language: string,
    id: string
}
export type ABOUT_UPDATE_RESPONSE = { MESSAGE: string }

export type ABOUT_DELETE_REQUEST = { id: string }

export type ABOUT_DELETE_RESPONSE =
    {
        MESSAGE: string
    }


// phone post types 
export type PHONEPOST_REQUEST = {
    email: string,
    phone: string,
    location: string,
    link01: string,
    link02: string,
    id?: string
}

export type PHONE = {
    email: string,
    phone: string,
    location: string,
    link01: string,
    link02: string,
    id: number
}

export type PHONEGET_RESPONSE = {
    message: string,
    result?: PHONE[]
}
export type PHONEUPDATE_REQUEST = {

    email: string,
    phone: string,
    location: string,
    link01: string,
    link02: string,
    id?: string
}
export type PHONEDELETE_REQUEST = {
    id: string
}

export type COMMON_RESPONSE = {
    message: string
}


export type INFROMATION_CREATE = {
    text: string
    yearExperience: string
    projectComplete: string
    technologies: string
    happyClient: string,
    id?: string
}

export type INFROMATION = {
    text: string
    yearExperience: string
    projectComplete: string
    technologies: string
    happyClient: string
    id: number
}

export type INFROMATION_GET = {
    message: string,
    result?: INFROMATION[]
}


export type INFROMATION_UPDATE = {
    text: string
    yearExperience: string
    projectComplete: string
    technologies: string
    happyClient: string
    id: string
}

export type INFROMATION_REMOVE = {
    id: string
}


export type INPUT_CREATE_REQUEST = {
    input01: string,
    text01: string,
    input02: string,
    text02: string,
    input03: string,
    text03: string,
    id?: number
}
export type INPUT_UPDATE_REQUEST = {
    input01: string,
    text01: string,
    input02: string,
    text02: string,
    input03: string,
    text03: string,
    id: number
}

export type INPUT = {
    input01: string,
    text01: string,
    input02: string,
    text02: string,
    input03: string,
    text03: string,
    id: number
}

export type INPUT_GET_RESPONSE = {
    message: string,
    result?: INPUT[]
}


export type INPUT_DELETE_REQUEST = {
    id: number
}



export type INPUT_CREATE = {
    name: string,
    head: string,
    input01: string,
    input02: string,
    input03: string,
    id?: number

}

export type COMMON_INPUT = {
    name: string,
    id: number,
    head: string,
    input01: string,
    input02: string,
    input03: string,

}

export type INPUT_GET = {
    message: string,
    result?: COMMON_INPUT[]
}

export type INPUT_UPDATE = {
    name: string,
    id: number,
    head: string,
    input01: string,
    input02: string,
    input03: string,
}

export type INPUT_DELETE = {
    id: number
}


export type CREATE_MESSAGE_REQUEST = {
    name: string,
    email: string,
    subject: string,
    issue: string,
    id?: number
}
export type UPDATE_MESSAGE_REQUEST = {
    name: string,
    email: string,
    subject: string,
    issue: string,
    id?: number
}
export type MESSAGE = {
    name: string,
    email: string,
    subject: string,
    issue: string,
    id: number
}
export type READ_MESSAGE_RESPONSE = {
    message: string,
    result?: MESSAGE[]
}

export type DELETE_MESSAGE_REQUEST = {
    id: number
}


export type SKILL_CREATE = {
    skill: string,
    id?: number
}
export type SKILL_UPDATE = {
    skill: string,
    id: number
}
export type Skill = {
    skill: string,
    id: number
}

export type SKILL_GET = {
    message: string,
    result?: Skill[]
}

export type SKILL_DELETE = {
    id: number
}


export type PROJECT_CREATE = {

    text: string,
    link01: string,
    link02: string,

}
export type PROJECT = {
    text: string,
    link01: string,
    link02: string,
    id: number
}
export type PROJECT_GET = {
    message: string,
    result?: PROJECT[]
}

export type PROJECT_UPDATE = {
    text: string,
    link01: string,
    link02: string,
    id: number
}

export type PROJECT_DELETE = {
    id: number
}